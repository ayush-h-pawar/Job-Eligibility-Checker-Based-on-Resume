# Job Eligibility Checker Based on Resume

Compare a job or internship posting with your résumé to see which skills overlap, which eligibility criteria need a closer look, and which three projects to highlight. The comparison runs in your browser using plain JavaScript. Pasted text stays in the tab. No API key, account, or package installation is required to run the app locally.

## Run locally

Clone the repository and start a local web server from the project folder. On Windows with Python installed, run:

```powershell
git clone https://github.com/ayush-h-pawar/Job-Eligibility-Checker-Based-on-Resume.git
cd Job-Eligibility-Checker-Based-on-Resume
py -m http.server 8000 --bind 127.0.0.1
```

On macOS or Linux, use `python3` in place of `py`. Open [localhost:8000](http://localhost:8000) and select **Load example** to try a complete comparison. Press Ctrl+C in the terminal to stop the server.

## Compare your own résumé

1. Paste the posting into **Job description**, including required skills, preferred skills, and eligibility criteria.
2. Paste your résumé into **Résumé text**, then select **Compare texts**. After the first comparison, results update as you edit.
3. Select a skill to see the source wording. Open **Eligibility** to check criteria such as graduation year and minimum CGPA. Open **Projects** to see up to three projects ranked by the role skills each one mentions.

For project ranking, use a **Projects** heading and put each title on its own line. Include the tools you actually used in the title or description:

```text
Projects
Expense Tracker
Built a Java application that stores transactions in MySQL.

Gesture Mouse
Used Python and OpenCV to move the cursor with hand gestures.
```

## How to read the score

Each identified core or required skill is worth **2 points**, and each preferred skill is worth **1 point**. The score is the percentage of available points matched in the résumé, rounded to the nearest whole number.

For example, if a role requires **Python** and **SQL** and prefers **Docker**, a résumé mentioning Python and Docker earns **3 of 5 points (60%)**. Eligibility is assessed separately. A high skill score can appear alongside a graduation-year mismatch.

Matching uses skill names, common aliases, and text patterns. A missing skill means the checker found no matching mention. Review the excerpts for skills described indirectly, and confirm any eligibility item marked **Verify** against the original posting.
