export const fetch = async (req, res) => {
  try {
    res.json({ message: "hello world" });
  } catch (e) {
    res.status(500).json({ error: "Internal server error" });
  }
};
