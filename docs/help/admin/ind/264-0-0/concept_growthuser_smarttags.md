---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e9c8c2cf064eec06130ceca0d4954afc3b21cc4e35916bfc207cfd57d39741d
title: List View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_growthuser_smarttags.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_growthuser_smarttags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e58551976ca32506ad1f068acb166e863cc8b7409a4390fbc59872ce4dc60ca
description: By default, Einstein displays recommended relationships as a list of cards.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# List View

By default, Einstein displays recommended relationships as a list of cards.

Each recommended relationship card has these components: record type icon (1), record name (2), action button (3), and evidence (4) that supports the relationship.

![List View](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/einstein_relationship_insights/images/eri_growthuser_smarttags.png)

- Record type icon: This icon indicates whether the record refers to a person or a company. By default, Einstein Relationship Insights uses the contact object for a person record and the account object for a company or organization record. So the record type icon is represented by either the standard contact or account icon. To explore relationships for the selection, click the record type icon or record name.
- Action button: To create, view, or delete existing records directly from Einstein’s relationship recommendations, use the action button. These icons represent actions for a recommended company or organization record.
    - Add: Click to create a record.
    - Open: Click to open the record.
    - Delete: Click to delete the relationship recommendation.
- Evidence: Snippet from the documents that supports the relationship. To view the documents that support the relationship, click **View More**.

For Einstein Activity Capture users, when viewing Einstein’s recommended relationships on a contact record, click **How You’re Connected** on a related person to see the full connection details.