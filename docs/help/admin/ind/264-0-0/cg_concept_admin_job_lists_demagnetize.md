---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecbc83d3dd67c67c1d9e0273b5c4fa16060bf8a833b2589a2ad1ade0cde9285e
title: Demagnetize Job Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_job_lists_demagnetize.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_job_lists_demagnetize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef5121a6c472c7a193e2ebd9c2d1097fdca683fd5bdf467284606b57f6158e07
description: Demagnetization is the disassociation of a job list from a visit.
products:
  - Consumer Goods
release: "264"
---
# Demagnetize Job Lists

Demagnetization is the disassociation of a job list from a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

A job list can be detached from a visit if:

- Any of the questions or surveys are unanswered during the visit.
- The visit is rescheduled and is no longer in the validity period of the job list.
- The job list gets reattached to the visit, and the visit is planned for the same customer, visit template, or user as the previous visit, and is a part of the existing visit magnetization process. If a visit date is moved within the validity period of a job list, then the job list is attached to the visit.
- Questions or surveys that are partially answered but still got detached during the visit appears as Unanswered during the visit magnetization process.

To detach a job list from a visit, select **Detach** in the Job Action Success field.