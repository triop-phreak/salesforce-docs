---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54a79d0cbdf4ef051165a24c8df1028610c345a509a5516cc96e7cf8f2ad9fc3
title: Executive Workspaces in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_executive.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_executive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2858dc9726728fb1eb905077705c18097b5372ba0bb06888e8745a748efd1cae
description: An executive workspace incorporates data from other workspaces, so you view and analyze data as if it’s one data pool. Executive workspaces can also function as a regular workspace allowing you to create data streams, and analyze data by creating rules, goals, calculated dimensions, and measurements.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Executive Workspaces in Marketing Cloud Intelligence

An executive workspace incorporates data from other workspaces, so you view and analyze data as if it’s one data pool. Executive workspaces can also function as a regular workspace allowing you to create data streams, and analyze data by creating rules, goals, calculated dimensions, and measurements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Executive workspace is a premium feature. If you’re interested in purchasing contact a Marketing Cloud Intelligence representative.

You can upgrade a workspace to an executive workspace when purchasing a Marketing Cloud Intelligence license. For example, if you purchase two workspace licenses and you want an executive workspace license as well, then you must purchase an additional license for the executive workspace.

When using an executive workspace, make sure the custom attributes, measurements, and dimensions are mapped and constructed with similar logic and consistency. For example, if custom classification 1 is defined differently under different workspaces, you can’t slice the data from these workspaces using the custom classification 1 dimension.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Calculated dimensions and measurements aren’t inherited from workspaces. If you want to use them in an executive workspace you have to either recreate them or push them.

Executive workspaces act as a separate unit. Data streams don’t appear under the executive workspace's Data Streams tab, and changes made in the executive workspace don’t apply to the included workspaces. For example, if you change a dimension or measurement display name in the executive workspace, the change isn’t applied to the included workspaces. Furthermore, events added in the included workspaces don’t appear in the executive workspace as well.