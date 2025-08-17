const origFetch = window.fetch;
window.fetch = async (input, init) => {
  if (init && init.headers) {
    if (init.headers.Authorization) {
      console.log(
        "YOUR AUTH KEY IS: ",
        init.headers.Authorization.replace("Bearer", "")
      );
    }
  }
  return origFetch(input, init);
};

const origSetRequestHeader = XMLHttpRequest.prototype.setRequestHeader;
XMLHttpRequest.prototype.setRequestHeader = function (header, value) {
  this._headers = this._headers || {};
  this._headers[header] = value;
  return origSetRequestHeader.apply(this, arguments);
};
