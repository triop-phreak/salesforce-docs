---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7306f1956ec8979399bd7fd66fa9a23cc93b3adc915fb63b29132e5c70b0b614
title: Configure an Out-of-Sequence Endorsement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_out_of_sequence_endorsement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_out_of_sequence_endorsement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa6b6a25a498a833567f7b0fba3c3777fa1f8daea3a18b3776955c0d4bd0c081
description: Configure the custom setting that enables the out-of-sequence endorsement support in your Lightning Web Component.
products:
  - Insurance
release: "264"
---
# Configure an Out-of-Sequence Endorsement

Configure the custom setting that enables the out-of-sequence endorsement support in your Lightning Web Component.

1. From **Setup**, in the **Quick Find box**, enter Custom Settings and then select **Custom Settings**.
2. Next to **Insurance Configuration Setup**, click **Manage**.
3. Click **New**.
4. Enter the insurance configuration setup information.
    
    - Name: EnableOutOfSequenceEndorsement
    - Setup Value: true
    
    The out-of-sequence endorsement is allowed after you create this setting in Insurance Configuration Setup.