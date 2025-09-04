<!-- Project Comments Go Here -->

- I have deleted several unused files and the code they contain.
- The font weights used in Figma do not match the ones specified in fonts.css. I have not changed this.
- I have assumed the desired date format is DD-MM-YYYY. The Figma design is unclear; it could also be MM-DD-YYYY. I am displaying all dates in UTC; in reality business context would dictate the correct behaviour here.
- The button styles in Figma differ from the ones pre-coded here. I have overridden the relevant styles only for the Load More button, rather than changing the styles for all buttons globally.
- I have not considered any unhappy paths (e.g. server errors, malformed server response)
- I have not added any tests that would require mocking server responses (either with MSW or by mocking the response to useQuery directly). These tests would be useful, but I didn't prioritise them before the time ran out.
