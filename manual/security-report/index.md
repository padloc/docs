---
title: Security Report
weight: 8
icon: shield-check
description: Find weak, reused, compromised, and expired credentials.
---

{% from "components/screenshot.njk" import screenshot %}

Open **Security Report** from the main menu to review potential problems in your
vault items. Availability depends on your account or organization's enabled
features.

Use the tabs above the categories to choose **All**, **My Vault** or an
organization when available. Choose a category to see its results alongside the
counts on a wide screen or on the next screen on a phone.

{{ screenshot("report", "Weak Passwords selected beside the list of affected items") }}

## Understanding Results

-   **Weak Passwords** are easy to guess, for example because they are short or
    predictable. Replace them with strong, randomly generated passwords.
-   **Reused Passwords** appear in more than one password field. Give each
    service a unique password so a leak at one service does not expose other
    accounts.
-   **Compromised Passwords** match passwords found in known data breaches.
    Change these passwords at the affected services promptly.
-   **Expired Items** have passed the
    [expiration period](../vaults/#expiration-period) you set for them. Review
    the credential and update the item after changing it at the service.

Select a result to open the item and inspect the highlighted password or
expiration time. For expired items, the age of the finding helps you decide
which credential to update first.

{{ screenshot("expired", "Expired items with the time since each expiration") }}

An item can appear in more than one category. A zero count means there are no
recorded findings for that check in the selected scope.

## Choosing Checks

Use the cog button in the report to open **Settings → Security**. Under
**Security Report**, enable or disable individual checks. If you disable every
check, the report shows that all security reports have been disabled.

The compromised-password check uses the Pwned Passwords service. Padloc hashes
each password locally and sends only the first five characters of the hash to
look up possible matches, then compares the returned results locally. This check
requires an internet connection; the plaintext password is not sent to the
lookup service.

## Resolving Findings

Open the affected item and use the
[password generator](../vaults/#generating-passwords) to choose a replacement.
Change the password with the service, save the corresponding value in Padloc,
and review other items that used the old password. Editing the saved value in
Padloc alone does not update the service.

For expired items, update the credential or remove the expiration period if it
no longer applies. Keep checks enabled for the issues you want Padloc to flag.
