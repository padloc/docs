---
title: Locking and Unlocking
weight: 7
icon: lock
description: How to lock and unlock the Padloc app, and caveats.
---

{% from "components/screenshot.njk" import screenshot %}

Lock Padloc when you step away from your device. To have Padloc lock itself
after a period of inactivity, open **Settings → Security**, enable **Lock
Automatically** and adjust **After**.

{{ screenshot("security", "Security settings with automatic locking enabled and the delay set to five minutes") }}

## Locking Manually

Choose the lock at the bottom of the main menu. On a phone, open the menu at the
bottom left first. Check the email under **Logged In As**, then enter your
master password and select **Unlock**. You can also use
[biometric unlock](../settings/#biometric-unlock) on a device where you enabled
it.

{{ screenshot("unlock", "Unlock screen with the signed-in email and master password field", 375, 667) }}

If the password is incorrect, a warning appears above **Unlock**. Check the
account shown under **Logged In As** and try again.

Locking keeps you signed in. [Log Out](../settings/#log-out) removes the local
account data and requires a new login.

## If You Forget Your Master Password

On the unlock screen, open the **…** menu next to your email address and choose
**Forgot Password**. After repeated unsuccessful login attempts, Padloc also
offers **Recover Account**. Recovery requires email verification and a new
master password, but it cannot decrypt the contents of your existing private
vault. Those contents are permanently lost. Access to shared vaults is suspended
until the Space owner
[reconfirms your membership](../orgs/#suspending-and-un-suspending-members). If
you own a Space, you'll need to reconfirm its members too.

Before recovering, check whether you still have an unlocked device or an
[exported backup](../settings/#exporting-data) from which to preserve or restore
your data. Keep the password for an encrypted backup available separately.

### Notes on security

When the application becomes locked, all references to unencrypted data are
deleted. However, like most other password managers which are based on browsers
and/or webviews, the application has no control over the retention of these
secrets in the process memory itself.

While this is common and generally accepted, we want to make sure it's
understood by our customers, for the sake of transparency.

> **NOTE:** The finding below is only relevant for the browser, Electron, and
> Tauri apps. Other versions aren't affected as they use separate processes and
> APIs to access memory.

With a simple test which involved taking memory dumps (`procdump`) of the
browser or webview process and using strings to extract known secrets,
[Radically Open Security](https://www.radicallyopensecurity.com/) noted that:

> It was found that secrets were prevalent in these dumps, even after locking
> the application. After closing the browser tab it was unpredictable when these
> memory areas were overwritten/inaccessible, but in practice they were retained
> at least several seconds to minutes.

> More sophisticated attacks do not require the above tooling and can be
> possibly executed from a malicious website or application opened in the same
> browser or system, or using memory side channels such (e.g.
> https://leaky.page/ ). Other scenarios would be shared devices (library,
> internet cafe, office, ...).

> Furthermore, no protections are in place to prevent secrets from being written
> to swap under memory pressure. A threat model where this is is relevant is
> e.g. an evil maid attack -- a computer may be turned off but secrets may have
> been written to unencrypted swap space, allowing them to be extracted.

**In summary:**

> A privileged adversary with remote or physical access to the device can
> extract secrets from memory dumps or leaks, even after the database was locked
> in the graphical interface. Although the attack complexity is relatively high,
> we believe that the threat level is elevated, due to the high impact of a
> compromised master secret. If unencrypted swap space is used, secrets may be
> written in plaintext to disk.

#### Solutions

-   Secure physical and remote access to your device
-   Make sure your swap space is encrypted
-   Prefer to use the apps that aren't based on Electron or Tauri
