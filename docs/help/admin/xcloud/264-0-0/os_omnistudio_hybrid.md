---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 593779a32b9564a2439cdac09445b9913c2b481cc54d716c51b0ff600f3a9a48
title: Omnistudio Hybrid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_hybrid.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_hybrid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b18febc0b95962edbd94cefd64f3b8169f33c3cd177732e5c9e7550d0ea1d455
description: Omnistudio Hybrid enables a dual-environment configuration that allows you to access both managed package and Omnistudio standard designers and runtimes within the same org.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Hybrid

Omnistudio Hybrid enables a dual-environment configuration that allows you to access both managed package and Omnistudio standard designers and runtimes within the same org.

Omnistudio Hybrid is enabled automatically when the Omnistudio license is enabled. If you don't have the license, contact Salesforce Customer Support to enable the Hybrid preference. Hybrid lets you use the standard designers and keep your existing managed package metadata and runtime.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Omnistudio Hybrid is available only for users on managed package runtime with managed package designers, or on standard runtime with managed package designers.

Omnistudio Hybrid encourages a transition to the standard designer by allowing standard and managed package components to coexist. You can continue managing legacy components in the managed package designer while building new components in the Omnistudio standard designer and runtime to experience a refreshed layout and improved performance.

To maintain stability and reduce migration complexity, the system locks a component to the designer you select when you create it. If you choose to manage a component using the standard designer, you can't open or configure it in the managed package designer. This restriction prevents mixing parent and child components across different designer types so that your implementation remains stable and consistent as you transition individual components to the standard designer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Components created in the standard designer are exclusive to that environment and you can't use them in the managed package designer. To move existing legacy components to the Omnistudio standard runtime and designer, use the [Omnistudio Migration Assistant](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_about_oma.htm&type=5&language=en_US).

## Key Features

- Object-level governance: Separate logic for standard and custom objects enables a modular digital transformation.
- Runtime locking: After the Managed Package Runtime setting is disabled, the system locks into standard runtime mode to maintain metadata stability.
- Designer flexibility: Switch between managed package and standard designers to resolve cross-dependency components before full deployment.

- **[Omnistudio Hybrid Compatibility Matrix](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_hybrid_compatibility_matrix.htm&release=264.0.0&type=5)**  
    Use this matrix to determine the active designer and runtime environment based on your org settings and object type.
- **[Create Components Using Omnistudio Hybrid](https://help.salesforce.com/s/articleView?id=xcloud.os_create_omnistudio_hybrid_components.htm&release=264.0.0&type=5)**  
    Select the Managed Using Standard Designer option when creating Omnistudio components to build new components in the standard designer while you continue managing legacy components in the managed package designer.