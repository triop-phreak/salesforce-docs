---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb315a14b60a44637f11bc3046d62697a41bce6d3cde2672ad82a43c12469782
title: Fix Compatibility and Configuration Problems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_validation_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_validation_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3534e6bad5ec9e83cd2128724f83917b6295036c13156d30af63d23ca8c12fd1
description: When you select fields or files to encrypt with Shield Platform Encryption, Salesforce automatically checks for potential side effects. The validation service then warns you if any existing settings may pose a risk to data access or your normal use of Salesforce. You have some options for how to clear up these problems.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Fix Compatibility and Configuration Problems

When you select fields or files to encrypt with Shield Platform Encryption, Salesforce automatically checks for potential side effects. The validation service then warns you if any existing settings may pose a risk to data access or your normal use of Salesforce. You have some options for how to clear up these problems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

If your results include error messages, you're probably running into one or more of these limitations:

Portals

You can’t encrypt standard fields, because a legacy customer or partner portal (created before 2013) is enabled in your organization. To deactivate a legacy customer portal, go to the Customer Portal Settings page in Setup. To deactivate a legacy partner portal, go to the Partners page in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Experience Cloud sites aren’t related to this issue. They’re fully compatible with encryption.

Criteria-Based Sharing Rules

You’ve selected a field that is used in a filter in a criteria-based sharing rule.

SOQL/SOSL queries

You’ve selected a field that’s either used in an aggregate function in a SOQL query, or it's a field used in a WHERE, GROUP BY, or ORDER BY clause.

Formula fields

You’ve selected a field that’s referenced by a custom formula field in an unsupported way. Formulas can use BLANKVALUE, CASE, HYPERLINK, IF, IMAGE, ISBLANK, ISNULL, NULLVALUE, and concatenation (&). Custom formula fields can reference encrypted data in Salesforce Classic but not Lightning Experience or via SOQL.

Flows and Processes

You’ve selected a field that’s used in one of these contexts.

- To filter data in a flow
- To sort data in a flow
- To filter data in a process
- To filter data in a record choice set
- To sort data in a record choice set

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note By default, your results only list the first 250 errors per element. You can increase the number of errors listed in your results to 5000. Contact Salesforce for help.

Report filters

You’ve selected a field that is used in one or more report filters. The filter configuration affects the analyzer impact review and the report.

- Probabilistic encryption can’t be enabled for fields used in report filters. To enable probabilistic encryption for a field, remove it from all report filters.
- Deterministic encryption can’t be enabled for fields used in report filters that contain anything other than `equals` and `not equal to` operators. To enable deterministic encryption for a field, remove all other operators from all report filters.
- The Analyzer tool analyses fields in public report folders that are shared with all internal users and ignores all others. To analyse fields in private or shared reports, either make the report public or don’t encrypt the fields.
- Using a probabilistically encrypted field in a report filter produces an error or unexpected results in the report. To ensure accurate results, either drop the encrypted field as a filter or don’t encrypt the field.
- Using encrypted fields in private or shared report will affect the reports.

List view filters

You’ve selected a field that is used in one or more list view filters. The filter configuration affects the analyzer impact review and the list view.

- Probabilistic encryption can’t be enabled for fields used in list view filters. To enable probabilistic encryption for a field, remove it from all list view filters.
- Deterministic encryption can’t be enabled for fields used in list view filters that contain anything other than `equals` and `not equal to` operators. To enable deterministic encryption for a field, remove all other operators from all list view filters.
- Using a probabilistically encrypted field in a list view filter produces an error or unexpected results in the list view. To ensure accurate results, either drop the encrypted field as a filter or don’t encrypt the field.
- Once a field is probabilistically encrypted, sorting a list view by it no longer produces a meaningful order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This page is about Shield Platform Encryption, not Classic Encryption. [What's the difference?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&type=5&language=en_US)