function createClinic(options) {
  const settings = options || {};
  const limit = Number.isInteger(settings.limit) && settings.limit >= 0
    ? settings.limit
    : 20;
  let tokens = Array.isArray(settings.tokens)
    ? settings.tokens.map(function (item) {
        return {
          token: item.token,
          name: item.name,
          phone: item.phone,
          status: item.status
        };
      })
    : [];
  let nextTokenNumber = tokens.reduce(function (highest, item) {
    return Number.isInteger(item.token) && item.token >= highest
      ? item.token + 1
      : highest;
  }, 1);

  function copyTokens() {
    return tokens.map(function (item) {
      return {
        token: item.token,
        name: item.name,
        phone: item.phone,
        status: item.status
      };
    });
  }

  function searchTokens(query) {
    const searchTerm = typeof query === "string" ? query.trim().toLowerCase() : "";
    if (!searchTerm) {
      return copyTokens();
    }

    return tokens.filter(function (item) {
      const name = typeof item.name === "string" ? item.name.toLowerCase() : "";
      const phone = typeof item.phone === "string" ? item.phone.toLowerCase() : "";
      return name.indexOf(searchTerm) !== -1 || phone.indexOf(searchTerm) !== -1;
    }).map(function (item) {
      return {
        token: item.token,
        name: item.name,
        phone: item.phone,
        status: item.status
      };
    });
  }

  function book(details) {
    const booking = details || {};
    const name = typeof booking.name === "string" ? booking.name.trim() : "";
    const phone = typeof booking.phone === "string" ? booking.phone.trim() : "";

    if (!name) {
      return { ok: false, error: "Patient name is required." };
    }
    if (!phone) {
      return { ok: false, error: "Phone number is required." };
    }

    const duplicate = tokens.some(function (item) {
      return item.status === "waiting" && item.phone === phone;
    });
    if (duplicate) {
      return { ok: false, error: "This phone number already has a waiting token." };
    }

    const patientCount = tokens.filter(function (item) {
      return item.status === "waiting" || item.status === "called";
    }).length;
    if (patientCount >= limit) {
      return { ok: false, error: "The daily patient limit has been reached." };
    }

    const token = nextTokenNumber;
    tokens.push({ token: token, name: name, phone: phone, status: "waiting" });
    nextTokenNumber += 1;
    return { ok: true, token: token };
  }

  function cancel(tokenNumber) {
    if (!Number.isInteger(tokenNumber)) {
      return { ok: false, error: "A valid token number is required." };
    }

    const item = tokens.find(function (tokenItem) {
      return tokenItem.token === tokenNumber;
    });
    if (!item) {
      return { ok: false, error: "Token not found." };
    }
    if (item.status === "called") {
      return { ok: false, error: "A called token cannot be cancelled." };
    }
    if (item.status === "cancelled") {
      return { ok: false, error: "This token is already cancelled." };
    }

    item.status = "cancelled";
    return { ok: true };
  }

  function callNext() {
    let next = null;
    tokens.forEach(function (item) {
      if (item.status === "waiting" &&
          (!next || item.token < next.token)) {
        next = item;
      }
    });

    if (!next) {
      return { ok: false, error: "Nobody is waiting." };
    }

    next.status = "called";
    return { ok: true, token: next.token };
  }

  return {
    book: book,
    cancel: cancel,
    callNext: callNext,
    getTokens: copyTokens,
    searchTokens: searchTokens
  };
}
