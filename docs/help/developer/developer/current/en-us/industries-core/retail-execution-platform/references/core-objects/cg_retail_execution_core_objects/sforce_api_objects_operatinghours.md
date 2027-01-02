---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ca0d9e5bedd6e7abe667939c81c56a145c3cac3a21c2ccea2068c32c5091062
title: OperatingHours
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_operatinghours.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_operatinghours.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adbf846f4a63f70d1f7f6cbd552376e23e502ab404ca5a438692aad8405ada0c
products:
  - Consumer Goods
---
# OperatingHours

Represents the hours in which a service territory, service resource, or account is available for work. OperatingHours is used by Field Service, Salesforce Scheduler, Salesforce Meetings, Sales Engagement, and Workforce Engagement.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** The description of the operating hours. Add any details that aren’t included in the name.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date when the operating hours record was last modified. Its label in the user interface is Last Modified Date .

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date when the operating hours record was last viewed.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the operating hours. For example, Summer Hours , Winter Hours , or Peak Season Hours .

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The ID of the owner of the operating hours record. This field is available in API version 59.0. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### TimeZone

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The time zone that the operating hours fall within.

Possible values are:

-   `Africa/Abidjan`
-   `Africa/Accra`
-   `Africa/Addis_Ababa`
-   `Africa/Algiers`
-   `Africa/Asmera`
-   `Africa/Bamako`
-   `Africa/Bangui`
-   `Africa/Banjul`
-   `Africa/Bissau`
-   `Africa/Blantyre`
-   `Africa/Brazzaville`
-   `Africa/Bujumbura`
-   `Africa/Cairo`
-   `Africa/Casablanca`
-   `Africa/Ceuta`
-   `Africa/Conakry`
-   `Africa/Dakar`
-   `Africa/Dar_es_Salaam`
-   `Africa/Djibouti`
-   `Africa/Douala`
-   `Africa/El_Aaiun`
-   `Africa/Freetown`
-   `Africa/Gaborone`
-   `Africa/Harare`
-   `Africa/Johannesburg`
-   `Africa/Juba`
-   `Africa/Kampala`
-   `Africa/Khartoum`
-   `Africa/Kigali`
-   `Africa/Kinshasa`
-   `Africa/Lagos`
-   `Africa/Libreville`
-   `Africa/Lome`
-   `Africa/Luanda`
-   `Africa/Lubumbashi`
-   `Africa/Lusaka`
-   `Africa/Malabo`
-   `Africa/Maputo`
-   `Africa/Maseru`
-   `Africa/Mbabane`
-   `Africa/Mogadishu`
-   `Africa/Monrovia`
-   `Africa/Nairobi`
-   `Africa/Ndjamena`
-   `Africa/Niamey`
-   `Africa/Nouakchott`
-   `Africa/Ouagadougou`
-   `Africa/Porto-Novo`
-   `Africa/Sao_Tome`
-   `Africa/Tripoli`
-   `Africa/Tunis`
-   `Africa/Windhoek`
-   `America/Adak`
-   `America/Anchorage`
-   `America/Anguilla`
-   `America/Antigua`
-   `America/Araguaina`
-   `America/Argentina/Buenos_Aires`
-   `America/Argentina/Catamarca`
-   `America/Argentina/Cordoba`
-   `America/Argentina/Jujuy`
-   `America/Argentina/La_Rioja`
-   `America/Argentina/Mendoza`
-   `America/Argentina/Rio_Gallegos`
-   `America/Argentina/Salta`
-   `America/Argentina/San_Juan`
-   `America/Argentina/San_Luis`
-   `America/Argentina/Tucuman`
-   `America/Argentina/Ushuaia`
-   `America/Aruba`
-   `America/Asuncion`
-   `America/Bahia`
-   `America/Bahia_Banderas`
-   `America/Barbados`
-   `America/Belem`
-   `America/Belize`
-   `America/Blanc-Sablon`
-   `America/Boa_Vista`
-   `America/Bogota`
-   `America/Boise`
-   `America/Cambridge_Bay`
-   `America/Campo_Grande`
-   `America/Cancun`
-   `America/Caracas`
-   `America/Cayenne`
-   `America/Cayman`
-   `America/Chicago`
-   `America/Chihuahua`
-   `America/Ciudad_Juarez`
-   `America/Coral_Harbour`
-   `America/Costa_Rica`
-   `America/Coyhaique`
-   `America/Creston`
-   `America/Cuiaba`
-   `America/Curacao`
-   `America/Danmarkshavn`
-   `America/Dawson`
-   `America/Dawson_Creek`
-   `America/Denver`
-   `America/Detroit`
-   `America/Dominica`
-   `America/Edmonton`
-   `America/Eirunepe`
-   `America/El_Salvador`
-   `America/Fort_Nelson`
-   `America/Fortaleza`
-   `America/Glace_Bay`
-   `America/Goose_Bay`
-   `America/Grand_Turk`
-   `America/Grenada`
-   `America/Guadeloupe`
-   `America/Guatemala`
-   `America/Guayaquil`
-   `America/Guyana`
-   `America/Halifax`
-   `America/Hermosillo`
-   `America/Indiana/Indianapolis`
-   `America/Indiana/Knox`
-   `America/Indiana/Marengo`
-   `America/Indiana/Petersburg`
-   `America/Indiana/Tell_City`
-   `America/Indiana/Vevay`
-   `America/Indiana/Vincennes`
-   `America/Indiana/Winamac`
-   `America/Inuvik`
-   `America/Iqaluit`
-   `America/Jamaica`
-   `America/Juneau`
-   `America/Kentucky/Louisville`
-   `America/Kentucky/Monticello`
-   `America/Kralendijk`
-   `America/La_Paz`
-   `America/Lima`
-   `America/Los_Angeles`
-   `America/Lower_Princes`
-   `America/Maceio`
-   `America/Managua`
-   `America/Manaus`
-   `America/Marigot`
-   `America/Martinique`
-   `America/Matamoros`
-   `America/Mazatlan`
-   `America/Menominee`
-   `America/Merida`
-   `America/Metlakatla`
-   `America/Mexico_City`
-   `America/Miquelon`
-   `America/Moncton`
-   `America/Monterrey`
-   `America/Montevideo`
-   `America/Montreal`
-   `America/Montserrat`
-   `America/Nassau`
-   `America/New_York`
-   `America/Nipigon`
-   `America/Nome`
-   `America/Noronha`
-   `America/North_Dakota/Beulah`
-   `America/North_Dakota/Center`
-   `America/North_Dakota/New_Salem`
-   `America/Nuuk`
-   `America/Ojinaga`
-   `America/Panama`
-   `America/Pangnirtung`
-   `America/Paramaribo`
-   `America/Phoenix`
-   `America/Port-au-Prince`
-   `America/Port_of_Spain`
-   `America/Porto_Velho`
-   `America/Puerto_Rico`
-   `America/Punta_Arenas`
-   `America/Rainy_River`
-   `America/Rankin_Inlet`
-   `America/Recife`
-   `America/Regina`
-   `America/Resolute`
-   `America/Rio_Branco`
-   `America/Santa_Isabel`
-   `America/Santarem`
-   `America/Santiago`
-   `America/Santo_Domingo`
-   `America/Sao_Paulo`
-   `America/Scoresbysund`
-   `America/Sitka`
-   `America/St_Barthelemy`
-   `America/St_Johns`
-   `America/St_Kitts`
-   `America/St_Lucia`
-   `America/St_Thomas`
-   `America/St_Vincent`
-   `America/Swift_Current`
-   `America/Tegucigalpa`
-   `America/Thule`
-   `America/Thunder_Bay`
-   `America/Tijuana`
-   `America/Toronto`
-   `America/Tortola`
-   `America/Vancouver`
-   `America/Whitehorse`
-   `America/Winnipeg`
-   `America/Yakutat`
-   `America/Yellowknife`
-   `Antarctica/Casey`
-   `Antarctica/Davis`
-   `Antarctica/DumontDUrville`
-   `Antarctica/Macquarie`
-   `Antarctica/Mawson`
-   `Antarctica/McMurdo`
-   `Antarctica/Palmer`
-   `Antarctica/Rothera`
-   `Antarctica/Syowa`
-   `Antarctica/Troll`
-   `Antarctica/Vostok`
-   `Arctic/Longyearbyen`
-   `Asia/Aden`
-   `Asia/Almaty`
-   `Asia/Amman`
-   `Asia/Anadyr`
-   `Asia/Aqtau`
-   `Asia/Aqtobe`
-   `Asia/Ashgabat`
-   `Asia/Atyrau`
-   `Asia/Baghdad`
-   `Asia/Bahrain`
-   `Asia/Baku`
-   `Asia/Bangkok`
-   `Asia/Barnaul`
-   `Asia/Beirut`
-   `Asia/Bishkek`
-   `Asia/Brunei`
-   `Asia/Chita`
-   `Asia/Choibalsan`
-   `Asia/Colombo`
-   `Asia/Dhaka`
-   `Asia/Dili`
-   `Asia/Dubai`
-   `Asia/Dushanbe`
-   `Asia/Famagusta`
-   `Asia/Gaza`
-   `Asia/Hebron`
-   `Asia/Ho_Chi_Minh`
-   `Asia/Hong_Kong`
-   `Asia/Hovd`
-   `Asia/Irkutsk`
-   `Asia/Jakarta`
-   `Asia/Jayapura`
-   `Asia/Jerusalem`
-   `Asia/Kabul`
-   `Asia/Kamchatka`
-   `Asia/Karachi`
-   `Asia/Kathmandu`
-   `Asia/Khandyga`
-   `Asia/Kolkata`
-   `Asia/Krasnoyarsk`
-   `Asia/Kuala_Lumpur`
-   `Asia/Kuching`
-   `Asia/Kuwait`
-   `Asia/Macau`
-   `Asia/Magadan`
-   `Asia/Makassar`
-   `Asia/Manila`
-   `Asia/Muscat`
-   `Asia/Nicosia`
-   `Asia/Novokuznetsk`
-   `Asia/Novosibirsk`
-   `Asia/Omsk`
-   `Asia/Oral`
-   `Asia/Phnom_Penh`
-   `Asia/Pontianak`
-   `Asia/Qatar`
-   `Asia/Qostanay`
-   `Asia/Qyzylorda`
-   `Asia/Riyadh`
-   `Asia/Sakhalin`
-   `Asia/Samarkand`
-   `Asia/Seoul`
-   `Asia/Shanghai`
-   `Asia/Singapore`
-   `Asia/Srednekolymsk`
-   `Asia/Taipei`
-   `Asia/Tashkent`
-   `Asia/Tbilisi`
-   `Asia/Thimphu`
-   `Asia/Tokyo`
-   `Asia/Tomsk`
-   `Asia/Ulaanbaatar`
-   `Asia/Urumqi`
-   `Asia/Ust-Nera`
-   `Asia/Vientiane`
-   `Asia/Vladivostok`
-   `Asia/Yakutsk`
-   `Asia/Yangon`
-   `Asia/Yekaterinburg`
-   `Asia/Yerevan`
-   `Atlantic/Azores`
-   `Atlantic/Bermuda`
-   `Atlantic/Canary`
-   `Atlantic/Cape_Verde`
-   `Atlantic/Faroe`
-   `Atlantic/Madeira`
-   `Atlantic/Reykjavik`
-   `Atlantic/South_Georgia`
-   `Atlantic/St_Helena`
-   `Atlantic/Stanley`
-   `Australia/Adelaide`
-   `Australia/Brisbane`
-   `Australia/Broken_Hill`
-   `Australia/Currie`
-   `Australia/Darwin`
-   `Australia/Eucla`
-   `Australia/Hobart`
-   `Australia/Lindeman`
-   `Australia/Lord_Howe`
-   `Australia/Melbourne`
-   `Australia/Perth`
-   `Australia/Sydney`
-   `Europe/Amsterdam`
-   `Europe/Andorra`
-   `Europe/Astrakhan`
-   `Europe/Athens`
-   `Europe/Belgrade`
-   `Europe/Berlin`
-   `Europe/Bratislava`
-   `Europe/Brussels`
-   `Europe/Bucharest`
-   `Europe/Budapest`
-   `Europe/Busingen`
-   `Europe/Chisinau`
-   `Europe/Copenhagen`
-   `Europe/Dublin`
-   `Europe/Gibraltar`
-   `Europe/Guernsey`
-   `Europe/Helsinki`
-   `Europe/Isle_of_Man`
-   `Europe/Istanbul`
-   `Europe/Jersey`
-   `Europe/Kaliningrad`
-   `Europe/Kirov`
-   `Europe/Kyiv`
-   `Europe/Lisbon`
-   `Europe/Ljubljana`
-   `Europe/London`
-   `Europe/Luxembourg`
-   `Europe/Madrid`
-   `Europe/Malta`
-   `Europe/Mariehamn`
-   `Europe/Minsk`
-   `Europe/Monaco`
-   `Europe/Moscow`
-   `Europe/Oslo`
-   `Europe/Paris`
-   `Europe/Podgorica`
-   `Europe/Prague`
-   `Europe/Riga`
-   `Europe/Rome`
-   `Europe/Samara`
-   `Europe/San_Marino`
-   `Europe/Sarajevo`
-   `Europe/Saratov`
-   `Europe/Skopje`
-   `Europe/Sofia`
-   `Europe/Stockholm`
-   `Europe/Tallinn`
-   `Europe/Tirane`
-   `Europe/Ulyanovsk`
-   `Europe/Uzhgorod`
-   `Europe/Vaduz`
-   `Europe/Vatican`
-   `Europe/Vienna`
-   `Europe/Vilnius`
-   `Europe/Volgograd`
-   `Europe/Warsaw`
-   `Europe/Zagreb`
-   `Europe/Zaporozhye`
-   `Europe/Zurich`
-   `GMT`
-   `Indian/Antananarivo`
-   `Indian/Chagos`
-   `Indian/Christmas`
-   `Indian/Cocos`
-   `Indian/Comoro`
-   `Indian/Kerguelen`
-   `Indian/Mahe`
-   `Indian/Maldives`
-   `Indian/Mauritius`
-   `Indian/Mayotte`
-   `Indian/Reunion`
-   `Pacific/Apia`
-   `Pacific/Auckland`
-   `Pacific/Bougainville`
-   `Pacific/Chatham`
-   `Pacific/Easter`
-   `Pacific/Efate`
-   `Pacific/Fakaofo`
-   `Pacific/Fiji`
-   `Pacific/Funafuti`
-   `Pacific/Galapagos`
-   `Pacific/Gambier`
-   `Pacific/Guadalcanal`
-   `Pacific/Guam`
-   `Pacific/Honolulu`
-   `Pacific/Johnston`
-   `Pacific/Kanton`
-   `Pacific/Kiritimati`
-   `Pacific/Kosrae`
-   `Pacific/Kwajalein`
-   `Pacific/Majuro`
-   `Pacific/Marquesas`
-   `Pacific/Midway`
-   `Pacific/Nauru`
-   `Pacific/Niue`
-   `Pacific/Norfolk`
-   `Pacific/Noumea`
-   `Pacific/Pago_Pago`
-   `Pacific/Palau`
-   `Pacific/Pitcairn`
-   `Pacific/Pohnpei`
-   `Pacific/Port_Moresby`
-   `Pacific/Rarotonga`
-   `Pacific/Saipan`
-   `Pacific/Tahiti`
-   `Pacific/Tarawa`
-   `Pacific/Tongatapu`
-   `Pacific/Truk`
-   `Pacific/Wake`
-   `Pacific/Wallis`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[OperatingHoursHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[OperatingHoursOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[OperatingHoursShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
