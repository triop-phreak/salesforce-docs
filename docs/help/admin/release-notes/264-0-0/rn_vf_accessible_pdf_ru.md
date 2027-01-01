---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f96f05255e95f15a6a5e09bd94db5327b84af0e5a0ee08a85401ccbbe3c14fd
title: Render Visualforce Pages as Accessible (Tagged) PDFs (Beta) (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_vf_accessible_pdf_ru.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_vf_accessible_pdf_ru.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8779bbac3a6a625815e34cc630a75ae2f650977726719a4f50c42486184876cd
description: With this update enabled, Visualforce pages rendered with renderAs="pdf" use the accessible PDF rendering engine, which produces tagged PDF/UA output. Tagged PDFs include the document structure and metadata that assistive technologies such as screen readers rely on. This update is available starting in Winter ’27.
products:
  - Cross Cloud
release: "264"
---
# Render Visualforce Pages as Accessible (Tagged) PDFs (Beta) (Release Update)

With this update enabled, Visualforce pages rendered with `renderAs="pdf"` use the accessible PDF rendering engine, which produces tagged PDF/UA output. Tagged PDFs include the document structure and metadata that assistive technologies such as screen readers rely on. This update is available starting in Winter ’27.

**Where:** This change applies to Lightning Experience, Salesforce Classic, and the Salesforce mobile app in Group, Professional, Enterprise, Performance, Unlimited, Developer, and Contact Manager editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Render Visualforce Pages as Accessible (Tagged) PDFs is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** Salesforce enforces this release update in Summer ’27. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your My Domain name or instance, and click the maintenance tab.

**Why:** When you enable this update, Visualforce pages that use `renderAs="pdf"` are rendered by the accessible PDF engine. The generated PDFs are tagged (PDF/UA) and include the structural information and metadata required for accessibility. You don't need to change your Visualforce markup.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Render Visualforce Pages as Accessible (Tagged) PDFs (Beta), follow the testing and activation steps. Enable the update in a sandbox, review the PDFs that the accessible PDF engine generates, and verify that the output is correct before the update is enforced in production.