export interface TestCaseRow {
    issueType: string;
    summary: string;
    description: string;
    preconditions: string;
    steps: string;
    expectedResult: string;
    priority: string;
    labels: string;
}

export function parseMarkdownTable(markdown: string): TestCaseRow[] {
    const lines = markdown.split('\n').map((line: string) => line.trim()).filter((line: string) => line.startsWith('|'));

    if (lines.length < 3) return [];

    const parsedData: TestCaseRow[] = [];

    for (let i = 2; i < lines.length; i++) {
        const row = lines[i];
        const cells = row.split('|').map((cell: string) => cell.trim());

        // Check if lengths match expected
        if (cells.length >= 9) {
            parsedData.push({
                issueType: cells[1] || 'Test',
                summary: cells[2] || '',
                description: cells[3] || '',
                preconditions: cells[4] || '',
                steps: cells[5] || '',
                expectedResult: cells[6] || '',
                priority: cells[7] || '',
                labels: cells[8] || ''
            });
        }
    }

    return parsedData;
}
