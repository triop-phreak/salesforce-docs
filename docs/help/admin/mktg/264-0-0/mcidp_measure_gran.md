---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a25483a283928f9e93ed7d454ccfc86537550355fec1542b886b73f5012390c
title: MDP Granularity in Calculated Measurements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_measure_gran.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_measure_gran.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c02f1f3c89c415523faaafaa5bc974df592f96114e30469a8ec3762ac6672dfb
description: Granularity is the level of detail considered and then represented in an analysis or query. The greater the granularity, the deeper the level of detail. With more detail, you can better understand the smaller components of your data and create a fuller picture.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Granularity in Calculated Measurements

Granularity is the level of detail considered and then represented in an analysis or query. The greater the granularity, the deeper the level of detail. With more detail, you can better understand the smaller components of your data and create a fuller picture.

For example, you have a calculated measurement that calculates cost per click (CPC) per media buy. The granularity is set to the media buy dimension, and the calculation is done on the values of each media buy key. By setting the granularity of the calculated measurement to a lower level, such as the creative level, the calculation now occurs at the creative key level when slicing the calculated measurement on any relevant dimension.