self.__scramjet$config = {
  prefix: "/scramjet/service/",
  codec: {
    encode: url => url && encodeURIComponent(url),
    decode: url => url && decodeURIComponent(url),
  },
  files: {
    wasm: "/scramjet-assets/scramjet.wasm.wasm",
    all: "/scramjet-assets/scramjet.all.js",
    sync: "/scramjet-assets/scramjet.sync.js",
  },
  flags: {
    rewriterLogs: false,
    scramitize: false,
    cleanErrors: true,
    sourcemaps: true,
  },
};
