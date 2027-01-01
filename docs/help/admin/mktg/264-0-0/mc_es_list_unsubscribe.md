---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 573211c5c26e7bb2b1683bd85e2dd98600f9c3ed7e84fa25d7fdf6f3fd889e64
title: List Unsubscribe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_list_unsubscribe.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_list_unsubscribe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79285a75c2e84d6f84911256f9357a4b269b41620fb2c929f3b90d582dbe8f89
description: Learn about list unsubscribes in Email Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# List Unsubscribe

Learn about list unsubscribes in Email Studio.

A list unsubscribe occurs when a user unsubscribes from a list only. For example, if a user unsubscribes from your Monthly Newsletter, they remain on any other email lists under which they exist. There are several ways a user can unsubscribe from a list.

## Import

To unsubscribe a subscriber from a list via subscriber List imports, include an Unsubscribed status in the import file.

## API

To unsubscribe a subscriber from a list via the API Subscriber Update call, pass in the appropriate ListID and Subscriber Status of unsubscribed.

## Subscriber Properties

To unsubscribe a subscriber from a list in the application via Subscriber Properties, complete these steps.

1. Click the **Subscribers** tab.
2. Click **my lists**
3. Select the subscriber you want to unsubscribe.
4. Click **View Properties**.
5. Click the **Lists** tab.
6. Select the list from which you want to unsubscribe the subscriber.
7. Click **Details**. The subscriber details for the highlighted list are displayed.
8. Click **Unsubscribe**.

The Unsubscribe window appears where you can enter an unsubscribe reason if appropriate. After it’s unsubscribed, the list has an Unsubscribed date on the Lists tab and the user has a red icon, indicating unsubscribed.

## Unsubscribe Center

Subscribers can unsubscribe from a list via the Unsubscription Center. Subscribers can reach the Unsubscription Center by clicking the Manage Subscriptions link, Unsubscribe link, or One-Click Unsubscribe link at the bottom of the email. The unsubscribe links can be customized in your account and appear differently than what’s listed here.

A confirmation page displays after the subscriber successfully unsubscribes from a list.

![unsubscribe success screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/mc_email/images/mc_es_unsubscribescreen.png)

## Subscription Center

Subscribers can also unsubscribe from a list via the Subscription Center. Subscribers can reach the Subscription Center by clicking the Manage Subscription link at the bottom of the email.

The list unsubscribe occurs in the Available Publications section of the Subscription Center. For a list to be included in this section, mark the list as Public when the list is created. If the checkbox next to the list name is selected, a subscriber is subscribed to that list. To unsubscribe from a list, the subscriber clears the appropriate checkbox and clicks the Update button.