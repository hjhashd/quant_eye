
export interface FundData {
    fundcode: string;
    name: string;
    jzrq: string; // Net Value Date
    dwjz: string; // Net Value
    gsz: string;  // Estimated Value (Real-time)
    gszzl: string; // Estimated Growth Rate (%)
    gztime: string; // Estimation Time
}

export const fetchFundData = async (code: string): Promise<FundData | null> => {
    try {
        const res = await fetch(`/api/fund?code=${code}`);
        if (!res.ok) {
            console.warn(`Failed to fetch fund ${code}`);
            return null;
        }
        const data = await res.json();
        if (data.error) {
            console.warn(`Fund API error for ${code}:`, data.error);
            return null;
        }
        return data as FundData;
    } catch (err) {
        console.error(err);
        return null;
    }
};
