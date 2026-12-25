---
title: Creating An Account
weight: 2
icon: baby
description: Creating a Padloc account is simple and takes only a few moments...
---

{% from "components/screenshot.njk" import screenshot %}

Use the [web app](https://web.padloc.app/) or [download Padloc](/downloads/).
Use the same email address on each device to access the same vaults.

## Step 1: Enter and confirm your email address

Enter an email address you control and select **Continue**. If you already have
an account, Padloc takes you through login instead.

{{ screenshot("welcome", "Padloc start screen with an email field and Continue button", 800, 650) }}

### Confirm your email address

When prompted, check your inbox for a verification code. Enter it in Padloc. If
the message doesn't arrive, check the address you entered and your spam folder.

If you're joining a Space, use the address that received the invitation. After
signup, [accept the invite](../orgs/#accepting-an-invite) with the separate
confirmation code from the Space owner.

{{ screenshot("verification", "Email Authentication showing the request subject and six-digit code field", 800, 650) }}

## Step 2: Accept Terms of Service

Enter the display name other members will see. Read the Terms of Service, tick
the checkbox if you agree and select **Create Account**.

{{ screenshot("consent", "Account creation with a display name and the terms checkbox", 800, 650) }}

## Step 3: Choose your master password

Your master password unlocks your vaults. Choose one you haven't used anywhere
else. Keep a copy in a safe place outside Padloc.
[Account recovery](../locking-and-unlocking/#if-you-forget-your-master-password)
cannot restore your private vault without it.

### Option 1: Let us generate a master password for you

Hover over the hidden passphrase or tap it to reveal the suggestion. Select
**Try Another One** to see a different suggestion. When you have one you can
remember, record it exactly, including the spaces, and select **Continue**.

{{ screenshot("choose-password", "Suggested passphrase and options to generate another or choose your own", 800, 800) }}

### Option 2: Choose your own master password

Select **Choose Your Own** and enter a long, unique password. Avoid predictable
phrases, personal details and variations of passwords you've used elsewhere.

## Step 4: Confirm your master password

Type it again under **Repeat Master Password** and select **Continue**. Use
**Change Password** if you need to go back.

{{ screenshot("confirm-password", "Repeat the selected master password before continuing", 800, 800) }}

## Step 5: Celebrate

Select **Get Started** to open your vault. You can
[create a login](../vaults/#creating-vault-items) or
[import data](../settings/#importing-data) from another password manager.

{{ screenshot("success", "Account creation complete with the Get Started button", 800, 650) }}
