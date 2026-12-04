/** The three screens are plain HTML files in /public. These rewrites give them clean addresses. */
module.exports = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/order.html" },
        { source: "/kitchen", destination: "/kitchen.html" },
        { source: "/admin", destination: "/admin.html" }
      ]
    };
  }
};
