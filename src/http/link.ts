const parseLinkParam = (param: string) => {
  const trimmed = param.trim();
  const [key, value] = trimmed.split("=");
  return [
    key.trim(),
    value.trim().slice(1, -1),
  ]; /* remove surrounding quotes */
};

interface LinkHeaderEntry {
  url: string;
  params: Record<string, string>;
}

const parseLinkHeaderEntry = (entry: string): LinkHeaderEntry => {
  const [url, ...params] = entry.split(";");

  return {
    url: url.trim().slice(1, -1) /* remove < and > */,
    params: Object.fromEntries(params.map(parseLinkParam)),
  };
};

export const parseLinkHeader = (header: string): LinkHeaderEntry[] =>
  header === "" ? [] : header.split(",").map(parseLinkHeaderEntry);
