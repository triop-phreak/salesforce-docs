---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66d4802bb49f26ba8d64157cfea6bcd70a0646e4bba401776c2bd57de091d940
title: Hurdle Evaluation - Framework Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_hurdle_evaluation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_hurdle_evaluation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47499272c594d6d1ab1d6fbafc4570b2ac22ae7ae35a69a1219429b3d864174c
description: Hurdles are a list of conditions that must be fulfilled before a promotion is executed. The conditions are defined for a particular promotion, during the order entry process.
products:
  - Consumer Goods
release: "264"
---
# Hurdle Evaluation - Framework Support

Hurdles are a list of conditions that must be fulfilled before a promotion is executed. The conditions are defined for a particular promotion, during the order entry process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Consumer Goods Cloud Mobile App Framework enables the evaluation of the fulfillment of conditions and hurdles. Only one promotion can be evaluated at a given time. A promotion can have a maximum of 50 hurdles. The business logic loads the complete list of hurdles when an order is loaded. The list is then filtered so that only the hurdles applicable to the current promotion are active. An attribute, maxRuntime, is supported in the Business Logic contract to specify the maximum time taken to execute the Business Logic function. The maxRuntime is an optional attribute and is measured in milliseconds. Only integer values are supported for this attribute. In addition an API, Facade.callBusinessLogicAsync, is used to enable the process of hurdle evaluation.