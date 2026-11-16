# Min Privacy Policy

Last updated: November 16, 2026

Min is a browser extension for finding and managing bookmarks from a new tab. This policy explains the information Min uses, stores in your browser, and sends to external services.

## Bookmarks and preferences

Min accesses bookmark titles, URLs, and folder structure to display, search, add, edit, delete, and move bookmarks. Saved changes update your browser's bookmarks. During an editing session, Min keeps draft changes and undo history in memory until you save or cancel them. Any bookmark synchronization through your browser account follows your browser settings.

Min stores preferences in the browser's storage for the extension. These include language, theme, font, date and time display, keyboard shortcuts, search engine, page layout, bookmark display, selected folder, and expanded or collapsed folders. It also stores a pending update-announcement version and a local copy of your theme preference for the initial page display.

Min reads the browser's standard font setting to show the default font in its settings. It obtains bookmark icons through the browser's favicon endpoint using each bookmark's URL.

Min does not send bookmarks or preferences to the developer, use advertising or analytics trackers, or sell user data.

## Web searches

Bookmark searches run within your browser. When you submit a web search, Min sends your search terms to your selected search service: Google, Bing, DuckDuckGo, or Brave. It then opens that service's results page. That service handles the request under its own privacy policy.

## Weather and location

Weather is off by default. When you configure weather, Min stores the selected city's name and coordinates, weather preferences, and cached weather results in your browser.

- City searches send the city name you enter and the display language to Open-Meteo's geocoding service as you type, after a short delay, once the query contains at least two characters. Updating the language of a saved city can also use this service.
- Weather requests send the selected location's latitude and longitude to Open-Meteo.
- When you choose to use your current location, Min requests coordinates from the browser's location feature. Min rounds these coordinates to two decimal places and sends them, along with the display language, to BigDataCloud to find the location name. Access to your current location requires location permission.

Requests to these services also disclose connection information such as your IP address. Their handling and retention of this information follow the [Open-Meteo privacy policy](https://open-meteo.com/en/terms) and the [BigDataCloud privacy policy](https://www.bigdatacloud.com/privacy-and-cookie-policy).

You can select a city manually instead of using your current location. Turning weather off stops further automatic weather requests; it does not itself delete the saved city or cached data. The developer does not receive a copy of your location or weather requests.

## Permissions

Min uses bookmark permission to display and manage bookmarks, favicon permission to obtain site icons and font settings permission to read the browser's standard font, and storage permission to save preferences and weather data. Location permission supports the current-location option described above.

## Retention and your choices

Preferences, update-announcement state, and weather data are stored locally in your browser profile. Preferences and weather data remain until replaced or deleted; a pending update-announcement version is removed when the announcement is claimed for display. Min treats weather results as fresh for one hour and may continue showing older results if a request fails. This freshness period does not automatically delete the stored results. Removing Min deletes its extension storage from that browser profile. The developer does not hold a server-side copy of this data.

Removing Min does not delete your browser's bookmarks. You can manage bookmarks in Min or your browser's bookmark manager. Information already sent to external services is subject to their own retention and deletion policies.

## Contact

Developer: Minyeong Jeong (bolerish)

For privacy questions, use the developer contact information on the [Min Chrome Web Store listing](https://chromewebstore.google.com/detail/ldneponnlimkbgkfnafacikfdoijkmph). Please do not include sensitive bookmark or location information in your message unless it is necessary to explain your question.

## Changes to this policy

When our data practices change, we will update this page and its last-updated date.
