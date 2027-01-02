---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba6dea2af247764332c0dbe1062a68b54baa8266fda6353cff0a07fc34be195b
title: FinServ_IdentificationDocument__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-identificationdocument.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-identificationdocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e424734224be4e8a85699b1a5b3ae5faabfbfbe2be3c697a7efddb023f41a9de
products:
  - Financial Services
---

# FinServ_IdentificationDocument__c

Represents information about documents used to verify an individual’s identity.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account associated with the identification document.

### DocumentNumber__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Number listed on the identification document.

### DocumentType__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Type of document used to verify the person’s identity. Valid values:

    -   Green Card
    -   License
    -   Other
    -   Passport
    -   Visa

### ExpirationDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date the document expires.

### IssueDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date the document was issued.

### IssuingCountry__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The country in which the document was issued. Valid values:

    -   Afghanistan
    -   Aland Islands
    -   Albania
    -   Algeria
    -   Andorra
    -   Angola
    -   Anguilla
    -   Antarctica
    -   Antigua and Barbuda
    -   Argentina
    -   Armenia
    -   Aruba
    -   Australia
    -   Austria
    -   Azerbaijan
    -   Bahamas
    -   Bahrain
    -   Bangladesh
    -   Barbados
    -   Belarus
    -   Belgium
    -   Belize
    -   Benin
    -   Bermuda
    -   Bhutan
    -   Bolivia, Plurinational State of
    -   Bonaire, Sint Eustatius and Saba
    -   Bosnia and Herzegovina
    -   Botswana
    -   Bouvet Island
    -   Brazil
    -   British Indian Ocean Territory
    -   Brunei Darussalam
    -   Bulgaria
    -   Burkina Faso
    -   Burundi
    -   Cambodia
    -   Cameroon
    -   Canada
    -   Cape Verde
    -   Cayman Islands
    -   Central African Republic
    -   Chad
    -   Chile
    -   China
    -   Christmas Island
    -   Cocos (Keeling) Islands
    -   Colombia
    -   Comoros
    -   Congo
    -   Congo, the Democratic Republic of the
    -   Cook Islands
    -   Costa Rica
    -   Cote d’Ivoire
    -   Croatia
    -   Cuba
    -   Curaçao
    -   Cyprus
    -   Czech Republic
    -   Denmark
    -   Djibouti
    -   Dominica
    -   Dominican Republic
    -   Ecuador
    -   Egypt
    -   El Salvador
    -   Equatorial Guinea
    -   Eritrea
    -   Estonia
    -   Ethiopia
    -   Falkland Islands (Malvinas)
    -   Faroe Islands
    -   Fiji
    -   Finland
    -   France
    -   French Guiana
    -   French Polynesia
    -   French Southern Territories
    -   Gabon
    -   Gambia
    -   Georgia
    -   Germany
    -   Ghana
    -   Gibraltar
    -   Greece
    -   Greenland
    -   Grenada
    -   Guadeloupe
    -   Guatemala
    -   Guernsey
    -   Guinea
    -   Guinea-Bissau
    -   Guyana
    -   Haiti
    -   Heard Island and McDonald Islands
    -   Holy See (Vatican City State)
    -   Honduras
    -   Hungary
    -   Iceland
    -   India
    -   Indonesia
    -   Iran, Islamic Republic of
    -   Iraq
    -   Ireland
    -   Isle of Man
    -   Israel
    -   Italy
    -   Jamaica
    -   Japan
    -   Jersey
    -   Jordan
    -   Kazakhstan
    -   Kenya
    -   Kiribati
    -   Korea, Democratic People’s Republic of
    -   Korea, Republic of
    -   Kuwait
    -   Kyrgyzstan
    -   Lao People’s Democratic Republic
    -   Latvia
    -   Lebanon
    -   Lesotho
    -   Liberia
    -   Libyan Arab Jamahiriya
    -   Liechtenstein
    -   Lithuania
    -   Luxembourg
    -   Macao
    -   Macedonia, the former Yugoslav Republic of
    -   Madagascar
    -   Malawi
    -   Malaysia
    -   Maldives
    -   Mali
    -   Malta
    -   Martinique
    -   Mauritania
    -   Mauritius
    -   Mayotte
    -   Mexico
    -   Moldova, Republic of
    -   Monaco
    -   Mongolia
    -   Montenegro
    -   Montserrat
    -   Morocco
    -   Mozambique
    -   Myanmar
    -   Namibia
    -   Nauru
    -   Nepal
    -   Netherlands
    -   New Caledonia
    -   New Zealand
    -   Nicaragua
    -   Niger
    -   Nigeria
    -   Niue
    -   Norfolk Island
    -   Norway
    -   Oman
    -   Pakistan
    -   Palestine
    -   Panama
    -   Papua New Guinea
    -   Paraguay
    -   Peru
    -   Philippines
    -   Pitcairn
    -   Poland
    -   Portugal
    -   Qatar
    -   Reunion
    -   Romania
    -   Russian Federation
    -   Rwanda
    -   Saint Barthélemy
    -   Saint Helena, Ascension and Tristan da Cunha
    -   Saint Kitts and Nevis
    -   Saint Lucia
    -   Saint Martin (French part)
    -   Saint Pierre and Miquelon
    -   Saint Vincent and the Grenadines
    -   Samoa
    -   San Marino
    -   Sao Tome and Principe
    -   Saudi Arabia
    -   Senegal
    -   Serbia
    -   Seychelles
    -   Sierra Leone
    -   Singapore
    -   Sint Maarten (Dutch part)
    -   Slovakia
    -   Slovenia
    -   Solomon Islands
    -   Somalia
    -   South Africa
    -   South Georgia and the South Sandwich Islands
    -   South Sudan
    -   Spain
    -   Sri Lanka
    -   Sudan
    -   Suriname
    -   Svalbard and Jan Mayen
    -   Swaziland
    -   Sweden
    -   Switzerland
    -   Syrian Arab Republic
    -   Taiwan
    -   Tajikistan
    -   Tanzania, United Republic of
    -   Thailand
    -   Timor-Leste
    -   Togo
    -   Tokelau
    -   Tonga
    -   Trinidad and Tobago
    -   Tunisia
    -   Turkey
    -   Turkmenistan
    -   Turks and Caicos Islands
    -   Tuvalu
    -   Uganda
    -   Ukraine
    -   United Arab Emirates
    -   United Kingdom
    -   United States
    -   Uruguay
    -   Uzbekistan
    -   Vanuatu
    -   Venezuela, Bolivarian Republic of
    -   Vietnam
    -   Virgin Islands, British
    -   Wallis and Futuna
    -   Western Sahara
    -   Yemen
    -   Zambia
    -   Zimbabwe

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: ID that uniquely identifies the financial account in an external data source.

### VerifiedBy__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the person who verified the document.

### VerifiedOn__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Date the identification document was verified.

