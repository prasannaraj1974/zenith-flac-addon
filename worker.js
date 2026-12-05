
export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        name: "Zenith FLAC Addon",
        status: "online"
      });
    }

    if (url.pathname === "/manifest.json") {
      return Response.json({
        id: "in.zenith.flac.addon",
        name: "Zenith FLAC Addon",
        version: "1.0.0",
        resources: ["search", "stream"]
      });
    }

    return Response.json({
      error: "Endpoint not found"
    }, { status: 404 });
  }
};
