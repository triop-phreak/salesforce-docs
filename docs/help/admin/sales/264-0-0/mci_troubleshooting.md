---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6a9682dc48c583e77a792d722e62619bf228601b042b508dfe9209cf6a0dd6e
title: Troubleshoot Momentum Call Recording
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd100bf6e525acc04af99a6240a97640bde02a55c4dad34a9251882b853c4751
description: Make sure your recorded video calls have everything set up to capture call details.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Troubleshoot Momentum Call Recording

Make sure your recorded video calls have everything set up to capture call details.

## Permission Issues

- Make sure that there is a meeting host, and the host or a meeting participant is a Momentum user.
- Check if one or more members is on a blocklist.

## Setting Updates

- Momentum needs to be enabled with terms of service accepted.
- Video provider needs to be supported and integrated by the Momentum user.
- Automatic recording might be off at the org level.
- The native platform doesn't allow recording or recording might be turned off.
- If Zoom recordings stop appearing in Salesforce, confirm with your Salesforce admin whether your Zoom integration user was connected to Momentum in another org, including a sandbox org. A Zoom user can be connected to only one org at a time, and the most recent connection replaces earlier ones. Use a unique Zoom integration user in each org.

## Meeting Issues

- Make sure that the meeting wasn't canceled or marked private.
- Users might have turned off recording manually or an attendee might have opted out.
- Check that the conference link or other details weren't missing.

## Notetaker Issues

- To use Momentum Notetaker, make sure that Notetaker recording is enabled in Setup.
- If the meeting was set up outside the org or within 15 minutes, make sure to add Momentum Notetaker to the meeting manually.
- If the meeting host isn't a Momentum user, up to 50 meeting participants are checked for a Momentum license. Notetaker can join if a license is found, and the licensed participant is listed as the owner of the recording.