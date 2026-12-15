# Text-Driven Fine-Grained Human Motion Generation: A Survey

A working repository for the survey manuscript and its GitHub Pages project site.

## Contents

- `chapter4/`–`chapter9/`: editable chapter LaTeX, BibTeX references, and standalone entry points.
- `survey_draft.txt`: extracted text of the provided manuscript PDF, retained as a reading copy.
- `index.html`, `assets/`: static project page.
- `.github/workflows/pages.yml`: deploys the static page to GitHub Pages on pushes to `main`.

## Build a chapter

Compile a chapter entry point such as `chapter4/main_chapter4.tex` with a LaTeX distribution that includes IEEEtran and the packages used in the source. Run LaTeX and BibTeX as needed. The chapter entry points currently contain draft author/title metadata.

## Publish

Create a GitHub repository, set its default branch to `main`, then push this directory. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source. Replace `USERNAME/REPOSITORY` links in `index.html` with the actual GitHub path. Fill in author, paper, and citation information when finalized.

## Citation

Citation metadata is not included yet because the manuscript details are still draft.
