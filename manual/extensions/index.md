---
title: Browser Extensions
weight: 9
icon: browser
description: Everything you need to know about the Padloc browser extensions.
---

{% from "components/screenshot.njk" import screenshot %}

Use the Padloc extension to look up credentials for the current site without
leaving your browser.

## Getting Started

Choose your browser on the [downloads page](/downloads/). Install the extension
and pin it to the toolbar for quick access. Open Padloc, enter your email and
follow the sign-in prompts. If you're new,
[create an account](../create_account/) first.

If the extension supports biometric unlock, enable it under **Settings →
Security** in the extension. Setup may open a separate browser tab. Return to
the toolbar popup after setup.

## Browsing, Editing & More

Use the menu in the compact view to switch vaults or search for an item. Select
**+** to add a login. Open a login and use **… → Edit** to change its details.
Use the back arrow to return to the list.

{{ screenshot("popup", "A login in the narrow item view with the actions menu at the top right", 360, 600) }}

## Website Matching

Save the site's address in a URL field, such as **Website**. When you visit the
site, open the extension to see matching items. If an item is missing, find it
under **All Vaults** and check its saved URL. Check the address in your browser
before filling any credentials.

{{ screenshot("matches", "Website-filtered list showing the saved login for figma.com", 360, 600) }}

## Filling Form Elements

### Drag & Drop

Open the extension and drag a field from the list or item details onto the
corresponding input on the page. If the list is compact, open the item first.

### Context Menu

For a matching item, right-click the input on the page. Where supported, choose
the matching Padloc item in the browser's context menu and select the field to
fill.

### Copy & Paste

Select the value in the item list or choose **Copy** in the field's actions.
Return to the website and paste into the correct input. For one-time codes,
check the countdown before copying.
