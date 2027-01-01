---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 388974336542ce31f7b2e4111105f6a9b93dcfbbdcb8b7f6bacbf9cf5af9ad51
title: Upgrade an Omniscript's Property Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_upgrade_an_omniscript_s_property_set_9033.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_upgrade_an_omniscript_s_property_set_9033.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 864f33ea49be4946f8d90bd20a50d5964283a2c8fecfc8d654e5b30750d4ab09
description: When using an existing Omniscript in the Omniscript Designer, create a new version of the Omniscript to update the Omniscript's property set. In an org with multiple developers, errors could appear in the designer when using the same Omniscript without a new version. Prevent or resolve this error by upgrading the Omniscript's property set.
products:
  - Omnistudio
release: "264"
---
# Upgrade an Omniscript's Property Set

When using an existing Omniscript in the Omniscript Designer, create a new version of the Omniscript to update the Omniscript's property set. In an org with multiple developers, errors could appear in the designer when using the same Omniscript without a new version. Prevent or resolve this error by upgrading the Omniscript's property set.

Without a new version, errors could appear in the designer. Prevent or resolve this error by upgrading the Omniscript's property set.

1. From your Omniscript, click **New Version** to trigger a class that adds any missing JSON properties.
2. Repeat the process for any older or imported Omniscripts.