# Body & Doctors

An interactive website about what doctors think while they work, the body they look after, and how to become one of them.
Pick an hour of a hospital day and hear that doctor in their own words. Then explore the body map, compare training paths and open free textbooks.

**[Open the website](https://billy-212.github.io/body-and-doctors/)** | [中文简介](#中文简介)

![Screenshot of the opening screen with the general surgeon’s thoughts at 07:50](docs/screenshot.png)

## Features

- **One hospital day:** 12 doctors, 12 moments, told in the first person. The page changes colour from dawn to night.
- **Body map** with 11 clickable parts, drawn in SVG, with matching buttons for keyboards and screen readers.
- **12 doctors** with their work, example study topics and training path.
- **Search, filters and sorting**, including "shortest training first".
- **8 free textbooks** with authors, level, licence and a link to the official page.
- **Training bars on one shared scale**, so paths can be compared by eye.
- Works on phones and computers.

## Run it

You need [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
npm install
npm run dev
```

Then open the address shown in the terminal.

```bash
npm test        # run the tests
npm run build   # create the final site in dist/
```

## How it works

```text
src/
  data/         organs, doctors, voices and books, stored as plain JavaScript objects
  utils/        functions for searching, sorting and adding up years
  components/   parts of the page: Shift, BodyMap, DoctorRow, Books…
  App.jsx       holds the state and connects the parts
  styles.scss   all styles
tests/          tests for the functions, the data and the page
```

1. `App.jsx` remembers the chosen doctor, the selected organ, the filters and the sort order.
2. When one of them changes, React draws the page again.
3. The list of doctors is calculated each time: first `filterDoctors`, then `sortDoctors`.

Three decisions behind the code:

- **Each link between a doctor and an organ is stored once**, in `doctor.organIds`. The doctors for an organ are found from it, so the two lists cannot disagree.
- **Training time is a range** (`min` and `max`), because programs have different lengths.
- **The logic is separate from the page.** Functions in `utils/` do not use React, so they are easy to test.

**Built with:** React, Vite, SCSS and Vitest. The font is [Atkinson Hyperlegible Next](https://www.brailleinstitute.org/freefont/) (SIL Open Font License), made to be easy to read for people with low vision.

## Sources and limits

- **The doctors’ voices are fiction** written for this site. They are not quotes from real doctors.
- Books are linked, not copied. Each book keeps its own licence, shown next to it.
- Every organ and doctor on the site links to its sources, such as the US National Institutes of Health, the Bureau of Labor Statistics and medical associations.
- Training times are for the **United States** only. A four-year bachelor's degree follows [EducationUSA](https://educationusa.state.gov/your-5-steps-us-study/research-your-options/undergraduate). Other countries use different systems.
- The "What to study" topics are examples chosen for this project, not an official curriculum.
- The body map is simplified and is not anatomically exact.
- This is a learning project, not medical advice.

The project was built with help from an AI assistant (Claude).

## Ideas for later

- Add training paths for China and other countries.
- Add a Chinese version of the site.

## 中文简介

这是一个关于医生工作、人体和医学职业的互动网站。选择医院一天中的某个时刻，就能以第一人称“听到”那位医生当时的想法。您还可以点击人体图了解器官，比较各科医生的培训时间，并找到免费教材。

- 12 位医生的第一人称独白（虚构内容，并非真实医生的原话）
- 11 个可点击的人体部位，12 种医生
- 支持搜索、筛选和按培训时间排序
- 8 本免费英文教材，附官方链接和许可证
- 使用 React、Vite、SCSS 和 Vitest 开发

运行方法：先安装 Node.js（22.12 或更高版本），然后执行 `npm install` 和 `npm run dev`。

网站内容为英文，培训年限仅适用于美国。本项目用于学习，不提供医疗建议。
