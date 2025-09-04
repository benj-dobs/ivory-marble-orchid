
export const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    const year = date.getUTCFullYear().toString();
    const month = (date.getUTCMonth() + 1).toString().padStart(2, "0");
    const day = date.getUTCDate().toString().padStart(2, "0");
    return `${day}-${month}-${year}`;
};
