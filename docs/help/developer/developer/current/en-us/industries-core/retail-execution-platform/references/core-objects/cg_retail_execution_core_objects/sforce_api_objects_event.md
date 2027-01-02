---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 354777f63c0bd83de8b4a26972f4431f73ee8c108310c782b459b608c4a38c95
title: Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_event.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6760ebfb0d0a112bafb7ced9d4ef6463bc868fa109e41f090abea37ede5bdd8
products:
  - Consumer Goods
---
# Event

Represents an event in the calendar. In the user interface, event and task records are collectively referred to as activities.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** Represents the ID of the related account. The AccountId is determined as follows. If the value of WhatId is any of the following objects, then Salesforce uses that object’s AccountId . Account Opportunity Contract Custom object that’s a child of Account If the value of the WhatId field is any other object, and the value of the WhoId field is a contact object, then Salesforce uses that contact’s AccountId . If your org uses Shared Activities, Salesforce uses the AccountId of the primary contact. Otherwise, Salesforce sets the value of the AccountId field to null . For information on IDs, see ID Field Type. This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### ActivityDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Contains the event’s due date if the IsAllDayEvent flag is set to true . This field is a date field with a timestamp that’s always set to midnight in the Coordinated Universal Time (UTC) time zone. Don’t attempt to alter the timestamp to account for time zone differences. Label is Due Date Only . This field is required in API versions 12.0 and earlier if the IsAllDayEvent flag is set to true . The value for this field and StartDateTime must match, or one of them must be null .

### ActivityDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Contains the event’s due date if the IsAllDayEvent flag is set to false . The time portion of this field is always transferred in the Coordinated Universal Time (UTC) time zone. Translate the time portion to or from a local time zone for the user or the application, as appropriate. Label is Due Date Time . This field is required in API versions 12.0 and earlier if the IsAllDayEvent flag is set to false . The value for this field and StartDateTime must match, or one of them must be null .

### Description

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Contains a text description of the event. Limit: 32,000 characters.

### DurationInMinutes

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Contains the event length, in minutes. Even though this field represents a temporal value, it’s an integer type—not a Date/Time type. Required in API versions 12.0 and earlier if IsAllDayEvent is false. In API versions 13.0 and later, this field is optional, depending on the following: If IsAllDayEvent is true, you can supply a value for either DurationInMinutes or EndDateTime . Supplying values in both fields is allowed if the values add up to the same amount of time. If both fields are null , the duration defaults to one day. If IsAllDayEvent is false, a value must be supplied for either DurationInMinutes or EndDateTime . Supplying values in both fields is allowed if the values add up to the same amount of time. If the multiday event feature is enabled, then API versions 13.0 and later support values greater than 1440 for the DurationInMinutes field. API versions 12.0 and earlier can’t access event objects whose DurationInMinutes is...

### EndDate

**Type:** date

**Properties:** Filter, Group, Nillable, Sort

**Description:** Read-only. Available in API versions 46.0 and later. This field supplies the date value that appears in the EndDateTime field. This field is a date field with a timestamp that is always set to midnight in the Coordinated Universal Time (UTC) time zone.

### EndDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Available in API versions 13.0 and later. The time portion of this field is always transferred in the Coordinated Universal Time (UTC) time zone. Translate the time portion to or from a local time zone for the user or the application, as appropriate. This field is optional, depending on the following: If IsAllDayEvent is true, you can supply a value for either DurationInMinutes or EndDateTime . Supplying values in both fields is allowed if the values add up to the same amount of time. If both fields are null , the duration defaults to one day. If IsAllDayEvent is false, a value must be supplied for either DurationInMinutes or EndDateTime . Supplying values in both fields is allowed if the values add up to the same amount of time. Depending on your API version, errors with the DurationInMinutes and EndDateTime fields may appear in different places. Versions 38.0 and before—Errors always appear in the DurationInMinutes field. Versions...

### EventSubtype

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Provides standard subtypes to facilitate creating and searching for events. This field isn’t updateable.

Possible values are:

-   `Event`

### GroupEventType

**Type:** picklist

**Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Read-only. Available in API versions 19.0 and later. The possible values are: 0 (Non–group event)—An event with no invitees. 1 (Group event)—An event with invitees. 2 (Proposed event)—An event created when a user requests a meeting with a contact, lead, or person account using the Salesforce user interface. When the user confirms the meeting, the proposed event becomes a group event. You can’t create, edit, or delete proposed events in the API. This value is no longer used in API version 41.0 and later. 3 (IsRecurrence2 Series Pattern)—An event representing an event series recurrence pattern in Lightning Experience.

Possible values are:

-   `0`
-   `1`
-   `2`
-   `3`

### IsAllDayEvent

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the ActivityDate field ( true ) or the ActivityDateTime field ( false ) is used to define the date or time of the event. Label is All-Day Event . See also DurationInMinutes and EndDateTime .

### IsArchived

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the event has been archived.

### IsChild

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the event is a child of another event ( true ) or not ( false ). For a child event, you can update IsReminderSet and ReminderDateTime only. You can query and delete a child event. If the objects related to the child event are different from those objects related to the parent event (this difference is possible if you use API version 25.0 or earlier) and one of the objects related to the child event is deleted, the objects related to the parent event are updated to ensure data integrity.

### IsGroupEvent

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the event is a group event—that is, whether it has invitees ( true ) or not ( false ).

### IsPrivate

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether users other than the creator of the event can ( false ) or can’t ( true ) see the event details when viewing the event user’s calendar. However, users with the View All Data or Modify All Data permission can see private events in reports and searches, or when viewing other users’ calendars. Private events can’t be associated with opportunities, accounts, cases, campaigns, contracts, leads, or contacts. Label is Private .

### IsRecurrence

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether a Salesforce Classic event is scheduled to repeat itself ( true ) or only occurs one time ( false ). This field is read-only when updating records, but not when creating them. If this field value is true , then RecurrenceEndDateOnly , RecurrenceStartDateTime , RecurrenceType , and any recurrence fields associated with the given recurrence type must be populated. Label is Create recurring series of events .

### IsRecurrence2

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Read-only. This field is available in API version 44.0 and later. Indicates whether a Lightning Experience event is scheduled to repeat ( true ) or only occurs one time ( false) . If this field value is true, then Recurrence2PatternText and Recurrence2PatternVersion must be populated. Label is Repeat .

### IsRecurrence2Exception

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Read-only. This field is available in API version 44.0 and later. Indicates whether an individual event in a Lightning Experience event series has a recurrence pattern that’s different from the rest of the series, making it an exception.

### IsRecurrence2Exclusion

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Read-only. This field is available in API version 44.0 and later. Indicates when updates to a Lightning Experience event series recurrence pattern have been made, but affect future event occurrences only. For past event occurrences, IsRecurrence2Exclusion is set to true , excluding past occurrences from the series recurrence pattern.

### IsReminderSet

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the activity is a reminder ( true ) or not ( false ).

### Location

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Contains the location of the event.

### MeetingUrl

**Type:** url

**Properties:** Filter, Nillable, Sort

**Description:** The URL to join a meeting.

### OrchestratorIdentifier

**Type:** string

**Properties:** Filter, Nillable, Sort

**Description:** Polymorphic identifier of the orchestrator that produced this Event: a MessagingSessionId (web/email-reply), a FlowElementRunId (cold-outbound nurture), or an ActionCadenceStepTrackerId (legacy SDR). Stamped server-side; used by meeting-lifecycle analytics. The Identifier suffix is used because this is a polymorphic Text identifier, not a typed ForeignKey.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Contains the ID of the user or public calendar who owns the event. Label is Assigned to ID . This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Calendar, User

### Recurrence2PatternStartDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** Read-only. This field is available in API version 44.0 and later. Indicates the date and time when the Lightning Experience event series begins. The time portion of this field is always transferred in the Coordinated Universal Time (UTC) time zone. Translate the time portion to or from a local time zone for the user or the application, as appropriate.

### Recurrence2PatternText

**Type:** textarea

**Properties:** Create, Nillable

**Description:** The RRULE that describes the recurrence pattern for Lightning Experience event series. Supports a subset of the RFC 5545 standard for internet calendaring and scheduling. See the Event Series section in this topic for usage examples. This field has a maximum length of 512 characters. This field is available in API version 44.0 and later, and has the Create property in API version 52.0 and later.

### Recurrence2PatternTimeZone

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** This field is available in API version 44.0 and later. Indicates the time zone in which the Lightning Experience event series was created or updated. This field uses standard Java TimeZone IDs. For example, America/Los_Angeles.

### Recurrence2PatternVersion

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Read-only. This field is available in API version 44.0 and later. Indicates the standard specifications for Lightning Experience event series recurrence patterns. The only possible value is 1 (RFC 5545 v4 RRULE)—RFC 5545 is a standard set of specifications for internet calendaring and scheduling that IsRecurrence2 adheres to for series recurrence patterns. RFC 5545 specifications for series recurrence patterns are called RRULES. For examples of RRULE usage, see the Lightning Experience Event Series and Recurring Events section in this topic.

Possible values are:

-   `1`
-   `2`

### RecurrenceActivityId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** Read-only. Not required on create. Contains the ID of the main record of the Salesforce Classic recurring event. Subsequent occurrences have the same value in this field.

This is a relationship field.

**Refers To:** Event

### RecurrenceDayOfMonth

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Indicates the day of the month on which the event repeats.

### RecurrenceDayOfWeekMask

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Indicates the day or days of the week on which the Salesforce Classic recurring event repeats. This field contains a bitmask. The values are as follows: Sunday = 1 Monday = 2 Tuesday = 4 Wednesday = 8 Thursday = 16 Friday = 32 Saturday = 64 Multiple days are represented as the sum of their numerical values. For example, Tuesday and Thursday = 4 + 16 = 20.

### RecurrenceEndDateOnly

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Indicates the last date on which the event repeats. For multiday Salesforce Classic recurring events, this date is the day on which the last occurrence starts. This field is a date field with a timestamp that is always set to midnight in the Coordinated Universal Time (UTC) time zone. Don’t attempt to alter the timestamp to account for time zone differences.

### RecurrenceInstance

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Indicates the frequency of the Salesforce Classic event’s recurrence. For example, 2nd or 3rd .

Possible values are:

-   `First`
-   `Fourth`
-   `Last`
-   `Second`
-   `Third`

### RecurrenceInterval

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Indicates the interval between Salesforce Classic recurring events.

### RecurrenceMonthOfYear

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Indicates the month in which the Salesforce Classic recurring event repeats.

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

### RecurrenceStartDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Indicates the date and time when the Salesforce Classic recurring event begins. The value must precede the RecurrenceEndDateOnly . The time portion of this field is always transferred in the Coordinated Universal Time (UTC) time zone. Translate the time portion to or from a local time zone for the user or the application, as appropriate.

### RecurrenceTimeZoneSidKey

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Indicates the time zone associated with a Salesforce Classic recurring event. For example, “UTC-8:00” for Pacific Standard Time.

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

**Description:** Indicates how often the Salesforce Classic event repeats. For example, daily, weekly, or every nth month (where “nth” is defined in RecurrenceInstance ).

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

### ShowAs

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Indicates how this event appears when another user views the calendar: Busy, Out of Office, or Free. Label is Show Time As .

Possible values are:

-   `Busy`
-   `Free`
-   `OutOfOffice`

### StartDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Indicates the start date and time of the event. Available in versions 13.0 and later. If the Event IsAllDayEvent flag is set to true (indicating that it’s an all-day Event), then the event start date information is contained in the StartDateTime field. The time portion of this field is always transferred in the Coordinated Universal Time (UTC) time zone. Translate the time portion to or from a local time zone for the user or the application, as appropriate. If the Event IsAllDayEvent flag is set to false (indicating that it isn’t an all-day event), then the event start date information is contained in the StartDateTime field. The time portion is always transferred in the Coordinated Universal Time (UTC) time zone. You need to translate the time portion to or from a local time zone for the user or the application, as appropriate. If this field has a value, then ActivityDate and ActivityDateTime must either be null or match the value of...

### Subject

**Type:** combobox

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The subject line of the event, such as Call, Email, or Meeting. Limit: 255 characters.

Possible values are:

-   `Call`
-   `Email`
-   `Meeting`
-   `Other`
-   `Send Letter/Quote`

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Indicates the event type, such as Call, Email, or Meeting.

Possible values are:

-   `Call`
-   `Email`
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

**Description:** The WhoId represents a human such as a lead or a contact. WhoIds are polymorphic. Polymorphic means a WhoId is equivalent to a contact’s ID or a lead’s ID. The label is Name ID . If Shared Activities is enabled, the value of this field is the ID of the related lead or primary contact. If you add, update, or remove the WhoId field, you might encounter problems with triggers, workflows, and data validation rules that are associated with the record. The label is Name ID . If the JunctionIdList field is used, all WhoId s are included in the relationship list. Beginning in API version 37.0, if the contact or lead ID in the WhoId field isn't in the EventWhoIds list, no error occurs and the ID is added to the EventWhoIds as the primary WhoId . If WhoId is set to null, an arbitrary ID from the existing EventWhoIds list is promoted to the primary position. This is a polymorphic relationship field.

**Relationship Name:** Who

**Relationship Type:** Lookup

**Refers To:** Contact, Lead
