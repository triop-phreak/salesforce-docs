---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 479dc08900b9ec1244930d04236dcef6e9231cb80ae64213ae493fe23b018e5a
title: Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_location.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b6cb4001f8f9e7e3e97064f271be996d978dc6e16e4988a71eee2995e19c416
products:
  - Consumer Goods
---
# Location

Represents details about a facility, building, room, or region.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CloseDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date the location closed or went out of service.

### ConstructionEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date construction ended at the location.

### ConstructionStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date construction began at the location.

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A brief description of the location.

### DrivingDirections

**Type:** string

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Directions to the location.

### Email

**Type:** email

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the email ID of the user.

### ExternalReference

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Identifier of a location.

### Fax

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the fax number of the user.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit of the location and vehicle.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsInventoryLocation

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the location stores parts. This field must be selected if you want to associate the location with product items.

### IsMobile

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the location moves. For example, a truck or tool box.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date when the location was last modified. Its label in the user interface is Last Modified Date .

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date the location was last viewed.

### Latitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The latitude of the location.

### Location

**Type:** location

**Properties:** Nillable

**Description:** The geographic location.

### LocationLevel

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** The location’s position in a location hierarchy. If the location has no parent or child locations, its level is 1. Locations that belong to a hierarchy have a level of 1 for the root location, 2 for the child locations of the root location, 3 for their children, and so forth.

### LocationType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Picklist of location types. It has no default values, so you must populate it before creating any location records.

Possible values are:

-   `Plant`
-   `Site`
-   `Van`
-   `Virtual`
-   `Warehouse`

### LogoId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A ContentAsset representing a logo for the location. This field is available in API version 50.0 and later. This is a relationship field.

**Relationship Name:** Logo

**Relationship Type:** Lookup

**Refers To:** ContentAsset

### Longitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The longitude of the location.

### Mobile

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the mobile number of the user.

### MobileLocationType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the category of the vehicle.

Possible values are:

-   `Bike`
-   `Car`
-   `CargoUnit`
-   `Truck`

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the location. For example, Service Van #4.

### OpenDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date the location opened or came into service.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The location’s owner or driver. This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ParentLocationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The location’s parent location. For example, if vans are stored at a warehouse when not in service, the warehouse is the parent location. This is a relationship field.

**Relationship Name:** ParentLocation

**Relationship Type:** Lookup

**Refers To:** Location

### Phone

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the phone or landline number of the user.

### PossessionDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date the location was purchased.

### RegistrationNumber

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unique identification number for the vehicle.

### RemodelEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date when remodel construction ended at the location.

### RemodelStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date when remodel construction started at the location.

### RootLocationId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** (Read Only) The top-level location in the location’s hierarchy. This is a relationship field.

**Relationship Name:** RootLocation

**Relationship Type:** Lookup

**Refers To:** Location

### TimeZone

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Picklist of available time zones.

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

### VisitorAddressId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Lookup to an account’s or client’s address. This is a relationship field.

**Relationship Name:** VisitorAddress

**Relationship Type:** Lookup

**Refers To:** Address

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[LocationHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[LocationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[LocationShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
