---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: feba7d4b56288f499b1305d41987fe69efff4738e8ba28a7f5f06bcc5499ea95
title: Task
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_task.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_task.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f511ac8702550732a38f5233b7e610b64ccb838e89ec5ebc27eee7457d6bfb06
products:
  - Consumer Goods
---
# Task

Represents a business activity such as making a phone call or other to-do items. In the user interface, Task and Event records are collectively referred to as activities.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** Represents the ID of the related Account. The AccountId is determined as follows. If the value of WhatId is any of the following objects, then Salesforce uses that object’s AccountId . Account Opportunity Contract Custom object that is a child of Account If the value of the WhatId field is any other object, and the value of the WhoId field is a Contact object, then Salesforce uses that contact’s AccountId . (If your organization uses Shared Activities, then Salesforce uses the AccountId of the primary contact.) Otherwise, Salesforce sets the value of the AccountId field to null . For information on IDs, see ID Field Type. This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### ActivityDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Represents the due date of the task. This field has a timestamp that is always set to midnight in the Coordinated Universal Time (UTC) time zone. The timestamp is not relevant; do not attempt to alter it to accommodate time zone differences. Label is Due Date . This field can’t be set or updated for a recurring task ( IsRecurrence is true ).

### CallDisposition

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Represents the result of a given call, for example, “we'll call back,” or “call unsuccessful.” Limit is 255 characters. Not subject to field-level security, available for any user in an organization with Salesforce CRM Call Center.

### CallDurationInSeconds

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Duration of the call in seconds. Not subject to field-level security, available for any user in an organization with Salesforce CRM Call Center.

### CallObject

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Name of a call center. Limit is 255 characters. Not subject to field-level security, available for any user in an organization with Salesforce CRM Call Center.

### CallType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The type of call being answered: Inbound, Internal, or Outbound.

Possible values are:

-   `Inbound`
-   `Internal`
-   `Outbound`

### CompletedDateTime

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date and time the task was saved with a Closed status. For insert, if the task is saved with a Closed status the field is set. If the task is saved with an Open status the field is set to NULL. For update, if the task is saved with a new Closed status, the field is reset. If the task is saved with a new non-closed status, the field is reset to NULL. If the task is saved with the same closed status (that is, unchanged) there is no change to the field. The status is a dynamic enum. If the Closed mapping is changed it won’t cause an update of existing tasks. Only new insert/update operations are affected.

### Description

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Contains a text description of the task.

### IsArchived

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the event has been archived. The default value of this field is false .

### IsClosed

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the task has been completed ( true ) or not ( false ). The default value of this field is false . Is only set indirectly via the Status picklist. Label is Closed .

### IsHighPriority

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates a high-priority task. This field is derived from the Priority field. The default value of this field is false .

### IsRecurrence

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the task is scheduled to repeat itself ( true ) or only occurs once ( false ). The default value of this field is false . This field is read-only on update, but not on create. If this field value is true , then RecurrenceStartDateOnly , RecurrenceEndDateOnly , RecurrenceType , and any recurrence fields associated with the given recurrence type must be populated. See Recurring Tasks .

### IsReminderSet

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether a popup reminder has been set for the task ( true ) or not ( false ). The default value of this field is false .

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the User or Group who owns the record. Label is Assigned To ID . This field accepts Groups of type Queue only. In the user interface, Group IDs correspond with the queue’s list view names. To create or update tasks assigned to Group, use v48.0 or later. This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### Priority

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Required. Indicates the importance or urgency of a task, such as high or low. The default value of this field is Normal .

Possible values are:

-   `High`
-   `Low`
-   `Normal`

### RecurrenceActivityId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** Read-only. Not required on create. ID of the main record of the recurring task. Subsequent occurrences have the same value in this field.

This is a relationship field.

**Refers To:** Task

### RecurrenceDayOfMonth

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The day of the month in which the task repeats.

### RecurrenceDayOfWeekMask

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The day or days of the week on which the task repeats. This field contains a bitmask. The values are as follows: Sunday = 1 Monday = 2 Tuesday = 4 Wednesday = 8 Thursday = 16 Friday = 32 Saturday = 64 Multiple days are represented as the sum of their numerical values. For example, Tuesday and Thursday = 4 + 16 = 20.

### RecurrenceEndDateOnly

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The last date on which the task repeats. This field has a timestamp that is always set to midnight in the Coordinated Universal Time (UTC) time zone. The timestamp is not relevant; do not attempt to alter it to accommodate time zone differences.

### RecurrenceInstance

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The frequency of the recurring task. Possible values are: First —1st Fourth —4th Last —last Second —2nd Third —3rd

Possible values are:

-   `First`
-   `Fourth`
-   `Last`
-   `Second`
-   `Third`

### RecurrenceInterval

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The interval between recurring tasks.

### RecurrenceMonthOfYear

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The month of the year in which the task repeats.

Possible values are:

-   `April`
-   `August`
-   `December`
-   `February`
-   `January`
-   `July`
-   `June`
-   `March`
-   `May`
-   `November`
-   `October`
-   `September`

### RecurrenceRegeneratedType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Represents what triggers a repeating task to repeat. Add this field to a page layout together with the RecurrenceInterval field, which determines the number of days between the triggering date (due date or close date) and the due date of the next repeating task in the series. Label is Repeat This Task . This field has the following picklist values: None : The task doesn’t repeat. After due date : The next repeating task will be due the specified number of days after the current task’s due date. After the task is closed : The next repeating task will be due the specified number of days after the current task is closed. (Task closed) : This task, now closed, was opened as part of a repeating series. When tasks in a series are set to repeat after their due date, Salesforce doesn’t create recurrences that would have been due in the past. Instead, Salesforce keeps adding the interval until a repeated task has a due date in the future. For...

Possible values are:

-   `RecurrenceRegenerateAfterDueDate`
-   `RecurrenceRegenerateAfterToday`
-   `RecurrenceRegenerated`

### RecurrenceStartDateOnly

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the recurring task begins. Must be a date and time before RecurrenceEndDateOnly .

### RecurrenceTimeZoneSidKey

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The time zone associated with the recurring task. For example, “UTC-8:00” for Pacific Standard Time.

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

### RecurrenceType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Indicates how often the task repeats. For example, daily, weekly, or every nth month (where “nth” is defined in RecurrenceInstance ).

Possible values are:

-   `RecursDaily`
-   `RecursEveryWeekday`
-   `RecursMonthly`
-   `RecursMonthlyNth`
-   `RecursWeekly`
-   `RecursYearly`
-   `RecursYearlyNth`

### ReminderDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Represents the time when the reminder is scheduled to fire, if IsReminderSet is set to true . If IsReminderSet is set to false , then the user may have deselected the reminder checkbox in the Salesforce user interface, or the reminder has already fired at the time indicated by the value.

### Status

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Required. Indicates the status of the task. The default value of this field is Not Started . Each predefined Status field implies a value for the IsClosed flag. To obtain picklist values, query the TaskStatus object. Possible values are: Completed Deferred In Progress Not Started Waiting on someone else This field can’t be updated for recurring tasks ( IsRecurrence is true ).

### Subject

**Type:** combobox

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The subject line of the task, such as “Call” or “Send Quote.” Limit: 255 characters.

Possible values are:

-   `Call`
-   `Other`
-   `Send Letter`
-   `Send Quote`

### TaskSubtype

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Provides standard subtypes to facilitate creating and searching for specific task subtypes. This field isn’t updateable. TaskSubtype values: Task Email LinkedIn —Available in API version 56.0 and later. List Email Cadence Call The Cadence subtype is an internal value used by Sales Engagement, and can’t be set manually.

Possible values are:

-   `Cadence`
-   `Call`
-   `Email`
-   `LinkedIn`
-   `ListEmail`
-   `Task`

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The type of task, such as Call or Meeting.

Possible values are:

-   `Call`
-   `Meeting`
-   `Other`

### WhatId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The WhatId represents nonhuman objects such as accounts, opportunities, campaigns, cases, or custom objects. WhatId s are polymorphic. Polymorphic means a WhatId is equivalent to the ID of a related object. The label is Related To ID . This is a polymorphic relationship field.

**Relationship Name:** What

**Relationship Type:** Lookup

**Refers To:** Account, AccountAccountRelation, AccountFlattenedHierarchy, AccountInternalOrgUnit, AccountProductCategoryClsfn, AccountRole, AccountTeamMemberPeriod, ApprovalSubmission, ApprovalSubmissionDetail, ApprovalWorkItem, AssessmentIndicatorDefinition, AssessmentTask, AssessmentTaskContentDocument, AssessmentTaskDefinition, AssessmentTaskOrder, Asset, AssetRelationship, Assortment, AssortmentProduct, AssortmentSpec, Case, CommSubscriptionConsent, ContactRequest, Contract, CostBook, CostBookEntry, DeliveryTask, DevopsActivityLog, DevopsEnvDeployment, DevopsEnvDeploymentMbr, DevopsEnvironment, DevopsPipeline, DevopsPipelineEnvironment, DevopsPipelineStage, DevopsPipelnStgProm, DevopsPipelnStgPromWkItem, DevopsProject, DevopsProjectEnvironment, DevopsProjectPipeline, DevopsRequestInfo, DocChkItemValidatedTarget, DocumentChecklistItem, EngagementAttendee, EngagementInteraction, EngagementTopic, Image, InStoreLocation, ListEmail, Location, MerchandisingSection, OperatingHoursHoliday, Opportunity, Order, OrderItemSpec, OrderSpec, OrderSpecAssortment, OrderSpecOrderItemSpec, OtherComponentTask, PartyConsent, PartyRoleRelation, Presentation, PresentationLinkedPage, PresentationPage, PresentationPageDependency, PresentationPartyAccess, ProcessException, Product2, ProductCatalog, ProductCatalogQual, ProductItem, ProductTransfer, ProductUnitOfMeasure, Promotion, PromotionChannel, PromotionPresentation, PromotionProduct, PromotionProductCategory, ReceivedDocument, ReceivedDocumentType, RecordAlert, RecordAlertActionableTarget, RetailLocationGroup, RetailStore, RetailStoreGroupAssignment, RetailStoreKpi, RetailVisitKpi, Route, Shift, Shipment, ShipmentItem, SignatureTask, SignatureTaskLineItem, Solution, SourceCodeRepoProvider, SourceCodeRepository, SourceCodeRepositoryBranch, StoreActionPlanTemplate, StoreAssortment, StoreProduct, TimeSheet, TimeSheetEntry, Tour, TradeDgtSgnSpecSet, TrdeMobPrcCalcSchm, TrdeMobPrcCalcSchmDter, TrdeMobPrcCalcSchmStep, TrdeMobPrcKeyAttribute, TrdeMobPrcKeyType, TrdeMobPrcSpec, TrdeMobPrcSrchStrategy, TrdeMobPrcSrchStrtgyStp, VehicleUserAssignment, Visit, VisitedParty, WorkItem, WorkItemComponent, WorkItemComponentList, WorkOrder, WorkOrderLineItem

### WhoId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The WhoId represents a human such as a lead or a contact. WhoIds are polymorphic. Polymorphic means a WhoId is equivalent to a contact’s ID or a lead’s ID. The label is Name ID . If Shared Activities is enabled, the value of this field is the ID of the related lead or primary contact. If you add, update, or remove the WhoId field, you might encounter problems with triggers, workflows, and data validation rules that are associated with the record. The label is Name ID . Beginning in API version 37.0, if the contact or lead ID in the WhoId field is not in the TaskWhoIds list, no error occurs and the ID is added to the TaskWhoIds as the primary WhoId . If WhoId is set to null, an arbitrary ID from the existing TaskWhoIds list is promoted to the primary position. This is a polymorphic relationship field.

**Relationship Name:** Who

**Relationship Type:** Lookup

**Refers To:** Contact, Lead
