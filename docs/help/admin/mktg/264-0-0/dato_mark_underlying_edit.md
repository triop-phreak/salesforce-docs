---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55f1b355655fa40834a8ff6ae4ae42b2d56a051c0d62242017f1f799451e16cf
title: Editing Underlying Entities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_underlying_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_underlying_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbfb58595cfb43104ed7affa0b2d54aa565ccd46fc39f8f9db6fdc05ef6dc871
description: Underlying Entities are editable so that you can apply your own business logic to the app’s entities.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Editing Underlying Entities

Underlying Entities are editable so that you can apply your own business logic to the app’s entities.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Any change you make to an app’s underlying entity can affect its functionality. It’s recommended that you first make a copy of the entity before changing it.

For example, if you’re using the Lead Generation app and you want to change the dates that are used in the Cohort table to a date that suits you, edit the Lead Time to Convert calculated dimension.

![edit\_entity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_underlying_edit.png)

If you’re using the Social Intelligence app and you want to change the General Benchmark value for post frequency, adjust the ‘Industry Value’ of the calculated measurement General Benchmark.

![edit\_calc](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_underlying_edit_calc.png)