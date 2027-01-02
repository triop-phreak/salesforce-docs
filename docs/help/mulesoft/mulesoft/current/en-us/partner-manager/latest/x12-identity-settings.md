---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 025ae1208b80c99625b52e83519324c2ddbf67d90ae0e4ef0b939d1656fb93e1
title: X12 - ISA Identifier Values
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/x12-identity-settings.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/x12-identity-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b7d313fcd14b4664b9adaab811bf6233f37af66411c018ac2661f95130e94f8f
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# X12 - ISA Identifier Values

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Refer to this information specifically for using ISA with X12.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Qualifier</p></td><td><div><div><p>The following Qualifier types are available with Anypoint Partner Manager:</p></div><div><ul><li><p><code>01 (DUNS Number)</code></p></li><li><p><code>02 (SCAC - Standard Carrier Alpha Code)</code></p></li><li><p><code>03 (FMC - Federal Maritime Commission)</code></p></li><li><p><code>04 (IATA - International Air Transport Association)</code></p></li><li><p><code>07 (Global Location Number (GLN))</code></p></li><li><p><code>08 (UCC EDI Number)</code></p></li><li><p><code>09 (X.121)</code></p></li><li><p><code>10 (DoD - Department of Defense Activity Address Code)</code></p></li><li><p><code>11 (DEA - Drug Enforcement Administration)</code></p></li><li><p><code>12 (Phone Number)</code></p></li><li><p><code>13 (UCS Code)</code></p></li><li><p><code>14 (DUNS Number and Suffix Number)</code></p></li><li><p><code>15 (Petroleum Accountants Society of Canada Company Code)</code></p></li><li><p><code>16 (DUNS Number with a Four Character Suffix)</code></p></li><li><p><code>17 (American Bankers Association (ABA) Transit Routing Number (Including Check Digit, 9 Digit))</code></p></li><li><p><code>18 (Association of American Railroads (AAR) Standard Distribution Code)</code></p></li><li><p><code>19 (EDI Council of Australia Communications ID)</code></p></li><li><p><code>20 (HIN - Health Industry Number)</code></p></li><li><p><code>21 (Integrated Postsecondary Education Data System, or (IPEDS))</code></p></li><li><p><code>22 (Federal Interagency Commission on Education, or FICE)</code></p></li><li><p><code>23 (National Center for Education Statistics Common Core of Data 12-Digit Number for Pre-K-Grade 12 Institutes, or NCES)</code></p></li><li><p><code>24 (The College Board’s Admission Testing Program 4-Digit Code of Postsecondary Institutes, or ATP)</code></p></li><li><p><code>25 (ACT, Inc. 4-Digit Code of Postsecondary Institutions.)</code></p></li><li><p><code>26 (Statistics of Canada List of Postsecondary Institutions)</code></p></li><li><p><code>27 (Carrier Identification Number)</code></p></li><li><p><code>28 (Fiscal Intermediary Identification Number)</code></p></li><li><p><code>29 (Medicare Provider and Supplier Identification Number)</code></p></li><li><p><code>30 (U.S. Federal Tax Identification Number)</code></p></li><li><p><code>31 (Jurisdiction Identification Number Plus 4)</code></p></li><li><p><code>32 (U.S. Federal Employer Identification Number (FEIN))</code></p></li><li><p><code>33 (National Association of Insurance Commissioners Company Code (NAIC))</code></p></li><li><p><code>34 (Medicaid Provider and Supplier Identification Number)</code></p></li><li><p><code>35 (Statistics Canada Canadian College Student Information System Institution Codes)</code></p></li><li><p><code>36 (Statistics Canada University Student Information System Institution Codes)</code></p></li><li><p><code>37 (Society of Property Information Compilers and Analysts)</code></p></li><li><p><code>38 (The College Board and ACT, Inc. 6-Digit Code List of Secondary Institutions)</code></p></li><li><p><code>AM (Association Mexicana del Codigo de Producto (AMECOP) Communication ID)</code></p></li><li><p><code>NR (NRMA - National Retail Merchants Association)</code></p></li><li><p><code>SA (User Identification Number)</code></p></li><li><p><code>SN (Standard Address Number)</code></p></li><li><p><code>ZZ (Mutually Defined)</code></p></li></ul></div></div></td><td><p>Yes</p></td></tr><tr><td><p>Identifier value</p></td><td><p>EDI X12-ISA ID for your partner; can be up to 15 characters. Your partner should supply you with the proper EDI X12 Interchange Sender and Receiver IDs.</p></td><td><p>Yes<br></p></td></tr></tbody></table>

## X12 - GS Values

Refer to this information specifically for using GS with X12.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Identifier Value</p></td><td><p>EDI X12-GS ID for your partner; can be up to 15 characters. Your partner should supply you with the proper EDI X12 Group Sender/Receiver ID.</p></td><td><p>Yes<br></p></td></tr></tbody></table>

## DUNS

Refer to this information specifically for using the DUNS number as an identifier.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Identifier Value</p></td><td><p>The DUNS number for your partner. The DUNS number is a nine-digit number that your partner supplies that corresponds to the Sender/Receiver ID.</p></td><td><p>Yes<br></p></td></tr></tbody></table>

## AS2 Identity

Refer to this information specifically for using the AS2 identity to identify a partner.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Identifier Value</p></td><td><p>The AS2 identity for your partner. Your partner should supply you with the proper Sender/Receiver AS2 identity.</p></td><td><p>Yes<br></p></td></tr></tbody></table>

## Delete Identifiers

You might want to delete an identifier when it is no longer needed. Deleting an existing host or
partner identifier impacts the identification and routing of B2B messages to the associated partner.
Remember that there must always be at least one identifier per message flow.

Ask yourself the following when deleting an identifier: Why do you want to delete it? Do you need to
replace it with another identifier?

After successfully deleting an identifier, you can create a new identifier with the same value as
the one you deleted. If you need to replace the identifier you are deleting, record the values and
qualifier type needed.

1.  In the sidebar, select **Partners**.

2.  In the **Identifiers** section, hover over the identifier that you want to delete and click the
    trash can icon that appears in the right-hand side of the row.

3.  If you need a replacement identifier, you can add it now by clicking **New**.

## See Also

- [X12 Settings - Receive from Partner](https://docs.mulesoft.com/partner-manager/latest/x12-receive-read-settings)
