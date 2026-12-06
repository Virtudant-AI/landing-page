# Security

This policy covers Virtudant AI's public repositories.

## Reporting a vulnerability

Do **not** open a public issue, pull request or discussion. Email **cajdiaz.dev@gmail.com** with:

- the repository and the branch, version or commit
- what you found and what an attacker could do with it
- steps to reproduce, with a proof of concept if you have one
- your operating system or device, if it matters
- whether you have reported it elsewhere

Leave out other people's personal data and working credentials.

## Forks and upstream code

If the problem is in an upstream project we forked, report it there and feel free to tell us too. If it comes from a change we made, or from how we build or ship, report it to us. If you are unsure, report it to us.

## What to expect

- We confirm receipt within 14 days.
- We tell you whether we can reproduce it and what we plan to do.
- We tell you when a fix ships and credit you unless you prefer not to be named.
- We suggest a 90-day disclosure window. There is no paid bug bounty.

## Good-faith research

We will not take legal action over research that follows this policy: test only your own copies, accounts and devices, don't touch data that isn't yours, don't harm users or disrupt services, and don't disclose before the agreed date.

## Supported versions

Fixes go to the default branch and the latest release. Older versions are not patched.

## Operational notes

- Never commit `upload-keystore.jks` or `key.properties`.
- The Windows installer is unsigned, so SmartScreen will warn on install.
