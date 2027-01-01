---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e0a42ebed769829d355888f958de21eac0f1a5310c55dde3fb9a94bb7cdd0c3
title: Apply PGP/GPG Decryptor Transformers in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_tc_transformers_decrypt_apply.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_decrypt_apply.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46ec9f99c9d5398b91e45a646d0b037a573098da6ce1022d8998b66cfa4351e9
description: You can use the PGP/GPG transformer when you want to decrypt uploaded encrypted files with a PGP/GPG decrypting tool.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Apply PGP/GPG Decryptor Transformers in Marketing Cloud Intelligence

You can use the PGP/GPG transformer when you want to decrypt uploaded encrypted files with a PGP/GPG decrypting tool.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37095e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37095e38 ">To apply transformers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37095e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

For more details about PGP, see [https://www.techtarget.com/searchsecurity/definition/Pretty-Good-Privacy](https://www.techtarget.com/searchsecurity/definition/Pretty-Good-Privacy). To enable this transformer, you need a passphrase and PGP/GPG private key.

1. From the **Connect & Mix** tab, select **Data Streams**, and then **Data Streams List**.
2. Create a data stream, or edit an existing one.
3. In the **Preview Source** screen, click **Edit Transformers**.
4. In the **Add Transformers** area, next to the **PGP/GPG Transformer**, click the blue plus icon.
5. (Optional) In the **Passphrase** field, if you defined a passphrase to encrypt the file or the data on top of an existing PGP key pair, enter it here.
6. (Optional) In the **Private Key Password** field, if you defined a password for the private key, enter it here.
7. In the **PGP/GPG Private Key** field, enter the private key.
8. The **Automatically remove the PGP/GPG file extension after decryption** checkbox is selected by default.
9. Click **Done**.