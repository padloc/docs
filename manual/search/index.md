---
title: Searching & Filtering
weight: 5
icon: search
description: Tips & Tricks on how to quickly find what you're looking for.
---

{% from "components/screenshot.njk" import screenshot %}

Open **All Vaults** to see everything you can access. On a phone, open the menu
at the bottom left to narrow the list. On larger screens, use the menu on the
left.

## Filtering By Vaults

Choose **My Vault** for personal items. Expand an organization and select one of
its vaults to see shared items. The heading above the list tells you which
collection you're browsing.

## Filtering By Tags

Expand **Tags** and select a tag. Items with that tag can come from different
vaults. To change the names, colors or order of your tags, open
[Settings → Tags](../settings/#tags).

{{ screenshot("filter", "The Design tag selected with matching items from the vaults") }}

## Favorites

Select the star on an item, then open **Favorites** in the menu to find it
again. Select the star again to remove the item from this list.

## Recently Used Items

Choose **Recently Used** to find items you've used lately without remembering
which vault they're in.

## Attachments

Choose **Attachments** to list items with files. Open an item and scroll to
[Attachments](../vaults/#attachments) to view its files.

## Searching

Select the magnifying glass above the list and start typing. Search covers all
your vaults, even if you started in a filtered list. Close search to return to
the previous view.

{{ screenshot("search", "Search results for portal across multiple vaults") }}

Search matches item names, tags, field names, and field values. Matching is
case-insensitive, and every space-separated search term must occur somewhere in
the item. For example, `alex work` can match a username containing "alex" and a
"work" tag on the same item. Search does not inspect the contents of attached
files.

## Finding Items With Security Warnings

Use [Security Report](../security-report/) to find weak, reused, compromised, or
expired credentials. Select a finding to open its item and review the value that
needs attention.
