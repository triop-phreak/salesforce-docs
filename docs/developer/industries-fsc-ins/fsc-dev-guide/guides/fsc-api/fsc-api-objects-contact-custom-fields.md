---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90f10ade0e2db01933b0ed270dbe6b5cec9273285aad91b654671e61172d8425
title: FinServ Contact Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-api-objects-contact-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-objects-contact-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4856504b8b8e0e64abf73aec2acfd1bd74cace84d6408f6a4d6351308e030bee
products:
  - Financial Services
---

# FinServ Contact Custom Fields

Represents information about an individual that pertains to their personhood, irrespective of their relationship with your firm, such as their birthdate or tax ID number. Custom fields extend the Contact object for use in Financial Services Cloud.

## Fields

### Affiliations__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Memberships in clubs, organizations, and alumni associations.

### Age__c

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Age. Calculated from `Contact.Birthdate`.

### AgeAsText__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Age expressed in years, months, and days. Calculated from `Contact.Birthdate`. Label is **Age Text**.

### AnnualIncome__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Annual income.

### BillingAddress__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The compound form of the billing address. Based on these address fields: `Account.BillingStreet`, `Account.BillingCity`, `Account.BillingState`, `Account.BillingPostalCode`, and `Account.BillingCountry`.

### Citizenship__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Citizenship.

### CommunicationPreferences__c

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Preferred communication channel. Valid values:

    -   Balance Activities:Email
    -   Balance Activities:Phone
    -   Balance Activities:SMS
    -   Fraud:Email
    -   Fraud:Phone
    -   Fraud:SMS
    -   Promotions:Email
    -   Promotions:Phone
    -   Promotions:SMS

### ContactPreference__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Preferred communication method.

    Valid values:

    -   Email
    -   Mobile
    -   Phone

### CountryOfBirth__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: This individual’s country of birth.

    Valid values:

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

### CountryOfResidence__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Country of primary residence.

### CreatedFromLead__c

-   **Type**: boolean
-   **Properties**
-   **Description**: Indicates whether this individual was created from a converted lead (`true`) or not (`false`).

### CurrentEmployer__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of current employer.

### CustomerTimezone__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Primary time zone.

    Valid values:

    -   Africa/Cairo
    -   Africa/Johannesburg
    -   Africa/Nairobi
    -   America/Anchorage
    -   America/Bogota
    -   America/Buenos_Aires
    -   America/Caracas
    -   America/Chicago
    -   America/Denver
    -   America/El_Salvador
    -   America/Halifax
    -   America/Indianapolis
    -   America/Lima
    -   America/Los_Angeles
    -   America/Mexico_City
    -   America/New_York
    -   America/Panama
    -   America/Phoenix
    -   America/Puerto_Rico
    -   America/Santiago
    -   America/Sao_Paulo
    -   America/St_Johns
    -   America/Tijuana
    -   Asia/Baghdad
    -   Asia/Bangkok
    -   Asia/Calcutta
    -   Asia/Colombo
    -   Asia/Dacca
    -   Asia/Dubai
    -   Asia/Hong_Kong
    -   Asia/Jakarta
    -   Asia/Jerusalem
    -   Asia/Kabul
    -   Asia/Kamchatka
    -   Asia/Karachi
    -   Asia/Katmandu
    -   Asia/Kuala_Lumpur
    -   Asia/Kuwait
    -   Asia/Manila
    -   Asia Rangoon
    -   Asia/Riyadh
    -   Asia/Saigon
    -   Asia/Seoul
    -   Asia/Shanghai
    -   Asia/Singapore
    -   Asia/Taipei
    -   Asia/Tashkent
    -   Asia/Tbilisi
    -   Asia/Tehran
    -   Asia/Tokyo
    -   Asia/Yekaterinburg
    -   Atlantic/Bermuda
    -   Atlantic/Cape_Verde
    -   Atlantic/South_Georgia
    -   Australia/Adelaide
    -   Australia/Brisbane
    -   Australia/Darwin
    -   Australia/Lord_Howe
    -   Australia/Perth
    -   Australia/Sydney
    -   Europe/Amsterdam
    -   Europe/Athens
    -   Europe/Berlin
    -   Europe/Bucharest
    -   Europe/Brussels
    -   Europe/Dublin
    -   Europe/Helsinki
    -   Europe/Istanbul
    -   Europe/Lisbon
    -   Europe/London
    -   Europe/Minsk
    -   Europe/Moscow
    -   Europe/Paris
    -   Europe/Prague
    -   Europe/Rome
    -   GMT
    -   Pacific/Auckland
    -   Pacific/Chatham
    -   Pacific/Enderbury
    -   Pacific/Fiji
    -   Pacific/Guadalcanal
    -   Pacific/Honolulu
    -   Pacific/Kiritimati
    -   Pacific/Niue
    -   Pacific/Norfolk
    -   Pacific/Pago_Pago
    -   Pacific/Tongatapu

### EmailVerified__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the individual’s email address has been verified (`true`), or not (`false`).

### EmployedSince__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Tenure with current employer.

### Facebook__c

-   **Type**: url
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Facebook profile URL.

### FaxVerified__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the individual’s fax number has been verified (`true`), or not (`false`).

### Gender__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Gender. Valid values:

    -   Female
    -   Male
    -   Decline to Specify
    -   Other

### HomeOwnership__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist Sort, Update
-   **Description**: Relationship to primary residence.

    Valid values:

    -   Rent
    -   Own
    -   Other

### HomePhoneVerified__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the home phone number has been verified

    (`true`), or not (`false`).


### IndividualId__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Unique ID that relates this individual’s contact record to its account record. Calculated from `Account.IndividualId__c`.

### IndividualType__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Type of individual. Valid values:

    -   Individual

### LanguagesSpoken__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Languages spoken.

### LastFourDigitSSN__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Last four digits of the individual’s Social Security number. This field is encrypted.

### LinkedIn__c

-   **Type**: url
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: LinkedIn profile URL.

### MailingAddress__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The compound form of the mailing address. Based on these address fields: `MailingStreet`, `MailingCity`, `MailingState`, `MailingPostalCode`, and `MailingCountry`.

### MaritalStatus__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Marital status. Valid values:

    -   Single
    -   Married
    -   Separated
    -   Divorced
    -   Widowed

### MarketingOptOut__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indication that the individual has opted out of receiving marketing materials.

    (`true`) or not (`false`).


### MobileVerified__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates the mobile phone number has been verified

    (`true`), or not (`false`).


### MostUsedChannel__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Most frequent communication channel.

    Valid values:

    -   Mobile
    -   Web
    -   Branch
    -   Call Center
    -   Other

### MotherMaidenName__c

-   **Type**: string
-   **Properties**: Create,

    Filter, Group, Nillable, Sort, Update

-   **Description**: Maiden name of the individual’s mother.

### NextLifeEvent__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Next major life event.

    Valid values:

    -   Children
    -   Critical Family Event
    -   Enter Workforce
    -   First Home Purchase
    -   Higher Education
    -   Moving
    -   Promotion
    -   Renovations
    -   Retirement
    -   Returning to Workforce

### NumberOfChildren__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update

### NumberOfDependents__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update

### Occupation__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Occupation.

### OtherAddress__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The compound form of the other address. Based on these address fields: `OtherStreet`, `OtherCity`, `OtherState`, `OtherPostalCode`, and `OtherCountry`.

### PreferredName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: This individual’s preferred name.

### PrimaryAddressIsBilling__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the billing address is the primary address (`true`) or not (`false`).

### PrimaryAddressIsMailing__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the mailing address is the primary address (`true`) or not (`false`).

### PrimaryAddressIsOther__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the other address is the primary address (`true`) or not (`false`).

### PrimaryAddressIsShipping__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the shipping address is the primary address (`true`) or not (`false`).

### PrimaryCitizenship\_\_

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Country of primary citizenship.

    Valid values:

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

### PrimaryLanguage__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: This individual’s primary language.

    Valid values:

    -   Abkhaz
    -   Adyghe
    -   Afrikaans
    -   Akan
    -   Albanian
    -   American Sign Language
    -   Amharic
    -   Arabic
    -   Aragonese
    -   Aramaic
    -   Armenian
    -   Aymara
    -   Balinese
    -   Basque
    -   Betawi
    -   Bosnian
    -   Breton
    -   Bulgarian
    -   Cantonese
    -   Catalan
    -   Cherokee
    -   Chickasaw
    -   Chinese
    -   Coptic
    -   Cornish
    -   Corsican
    -   Crimean Tatar
    -   Croatian
    -   Czech
    -   Danish
    -   Dawro
    -   Dutch
    -   English
    -   Esperanto
    -   Estonian
    -   Ewe
    -   Fiji Hindi
    -   Filipino
    -   Finnish
    -   French
    -   Galician
    -   Georgian
    -   German
    -   Greek, Modern
    -   Greenlandic
    -   Haitian Creole
    -   Hawaiian
    -   Hebrew
    -   Hindi
    -   Hungarian
    -   Icelandic
    -   Indonesian
    -   Inuktitut
    -   Irish (Gaelic)
    -   Italian
    -   Japanese
    -   Javanese
    -   Kabardian
    -   Kalasha
    -   Kannada
    -   Kashubian
    -   Khmer
    -   Kinyarwanda
    -   Korean
    -   Kurdish/Kurdî
    -   Ladin
    -   Latgalian
    -   Latin
    -   Lingala
    -   Livonian
    -   Lojban
    -   Low German
    -   Lower Sorbian
    -   Macedonian
    -   Malay
    -   Malayalam
    -   Mandarin
    -   Manx
    -   Maori
    -   Mauritian Creole
    -   Min Nan
    -   Mongolian
    -   Norwegian
    -   Oriya
    -   Pangasinan
    -   Papiamentu
    -   Pashto
    -   Persian
    -   Pitjantjatjara
    -   Polish
    -   Portuguese
    -   Quenya
    -   Rapa Nui
    -   Romanian
    -   Russian
    -   Scots
    -   Scottish Gaelic
    -   Serbian
    -   Serbo-Croatian
    -   Sinhalese
    -   Slovak
    -   Slovene
    -   Spanish
    -   Swahili
    -   Swedish
    -   Tagalog
    -   Tajik
    -   Tamil
    -   Tarantino
    -   Telugu
    -   Thai
    -   Tok Pisin
    -   Turkish
    -   Twi
    -   Ukrainian
    -   Upper Sorbian
    -   Urdu
    -   Uzbek
    -   Venetian
    -   Vietnamese
    -   Vilamovian
    -   Võrro
    -   Welsh
    -   Xhosa
    -   Yiddish
    -   Zazaki

### ReferredByContact__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: External contact referring this individual.

### ReferredByUser__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Internal Salesforce user who made the referral.

### ReferrerScore__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: A value of 0 to 100. A high score reflects a high rate of referral conversion.

### SecondaryCitizenship\_\_

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Country of secondary citizenship.

    Valid values:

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

### SecondaryLanguage__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: This individual’s secondary language.

    Valid values:

    -   Abkhaz
    -   Adyghe
    -   Afrikaans
    -   Akan
    -   Albanian
    -   American Sign Language
    -   Amharic
    -   Arabic
    -   Aragonese
    -   Aramaic
    -   Armenian
    -   Aymara
    -   Balinese
    -   Basque
    -   Betawi
    -   Bosnian
    -   Breton
    -   Bulgarian
    -   Cantonese
    -   Catalan
    -   Cherokee
    -   Chickasaw
    -   Chinese
    -   Coptic
    -   Cornish
    -   Corsican
    -   Crimean Tatar
    -   Croatian
    -   Czech
    -   Danish
    -   Dawro
    -   Dutch
    -   English
    -   Esperanto
    -   Estonian
    -   Ewe
    -   Fiji Hindi
    -   Filipino
    -   Finnish
    -   French
    -   Galician
    -   Georgian
    -   German
    -   Greek, Modern
    -   Greenlandic
    -   Haitian Creole
    -   Hawaiian
    -   Hebrew
    -   Hindi
    -   Hungarian
    -   Icelandic
    -   Indonesian
    -   Inuktitut
    -   Irish (Gaelic)
    -   Italian
    -   Japanese
    -   Javanese
    -   Kabardian
    -   Kalasha
    -   Kannada
    -   Kashubian
    -   Khmer
    -   Kinyarwanda
    -   Korean
    -   Kurdish/Kurdî
    -   Ladin
    -   Latgalian
    -   Latin
    -   Lingala
    -   Livonian
    -   Lojban
    -   Low German
    -   Lower Sorbian
    -   Macedonian
    -   Malay
    -   Malayalam
    -   Mandarin
    -   Manx
    -   Maori
    -   Mauritian Creole
    -   Min Nan
    -   Mongolian
    -   Norwegian
    -   Oriya
    -   Pangasinan
    -   Papiamentu
    -   Pashto
    -   Persian
    -   Pitjantjatjara
    -   Polish
    -   Portuguese
    -   Quenya
    -   Rapa Nui
    -   Romanian
    -   Russian
    -   Scots
    -   Scottish Gaelic
    -   Serbian
    -   Serbo-Croatian
    -   Sinhalese
    -   Slovak
    -   Slovene
    -   Spanish
    -   Swahili
    -   Swedish
    -   Tagalog
    -   Tajik
    -   Tamil
    -   Tarantino
    -   Telugu
    -   Thai
    -   Tok Pisin
    -   Turkish
    -   Twi
    -   Ukrainian
    -   Upper Sorbian
    -   Urdu
    -   Uzbek
    -   Venetian
    -   Vietnamese
    -   Vilamovian
    -   Võrro
    -   Welsh
    -   Xhosa
    -   Yiddish
    -   Zazaki

### ShippingAddress__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The compound form of the shipping address. Based on these address fields: `Account.ShippingStreet`, `Account.ShippingCity`, `Account.ShippingState`, `Account.ShippingPostalCode`, and `Account.ShippingCountry`.

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: ID that uniquely identifies this individual in an external data source.

### TaxBracket__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Rate at which this individual is taxed. Valid values:

    -   10%
    -   15%
    -   25%
    -   28%
    -   33%
    -   35%

### TaxId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Tax Identification Number or Social Security number.

### Twitter__c

-   **Type**: url
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Twitter profile URL.

### WeddingAnniversary__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date of wedding anniversary.

