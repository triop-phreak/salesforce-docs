---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 647ce50e2c0d0a1534490a594a609ab3071c273f32d3e0e374ddeabadffcfd30
title: Configure Options Manually (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_options_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_options_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a93e783d57bd1d73471392b6625882492c514e1bd430f79d6afdb3b08e30d85
description: For the managed package runtime, manually compose a multi-language Select element.
products:
  - Omnistudio
release: "264"
---
# Configure Options Manually (Managed Package)

For the managed package runtime, manually compose a multi-language Select element.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In Salesforce, define a set of custom labels and specify the translations for each one.
2. In Omniscript Designer, add a Select element with these settings: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d19480e49-option" id="d19480e53">Option Source</th>

            <td style="vertical-align:top;" headers="d19480e49-desc d19480e53">Manual</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d19480e49-option" id="d19480e62">Options</th>

            <td style="vertical-align:top;" headers="d19480e49-desc d19480e62">
              <ul>
                <li>Value: The value to be written to the data JSON if this option is
                  selected </li>

                <li>Label: The name of the Salesforce custom label from which the text for
                  the option is read.</li>

              </ul>

            </td>

          </tr>
        </tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_example.png)

Example For a list of animals, define three custom labels with translations in Salesforce.

  
| Custom Label | Default Value | Spanish Translation |
| --- | --- | --- |
| Animal\_Bear | Bear | Oso |
| Animal\_Dog | Dog | Perro |
| Animal\_Cat | Cat | Gato |

In Omniscript Designer, specify the Options for the Select element.

 
| Value | Label |
| --- | --- |
| 1 | Animal\_Bear |
| 2 | Animal\_Dog |
| 3 | Animal\_Cat |