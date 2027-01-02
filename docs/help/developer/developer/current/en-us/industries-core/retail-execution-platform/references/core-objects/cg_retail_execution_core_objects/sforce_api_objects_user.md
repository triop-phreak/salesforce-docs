---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a06eee2cf9f0ff33e9517abfb33f0792431956ef55c87f6467cf09215d0adbca
title: User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_user.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_user.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c55946d6f2cf47d317716f3d4fd187797c89a8d6a27461d588297b219b85e49
products:
  - Consumer Goods
---
# User

Represents a user in your organization.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### AboutMe

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Information about the user, such as areas of interest or skills. This field is available even if Chatter is disabled.

### AccountId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** ID of the Account associated with a Customer Portal user. Field value is null for Salesforce users. This field is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### Address

**Type:** address

**Properties:** Filter, Nillable

**Description:** Read-only. Compound form of the address. See Address Compound Fields for details on compound address fields.

### Alias

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. User’s alias. For example, jsmith .

### BadgeText

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** Experience Cloud site role shown on the user profile page.

### BannerPhotoUrl

**Type:** url

**Properties:** Filter, Nillable, Sort

**Description:** URL for the user's banner photo.

### CallCenterId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** If Salesforce CRM Call Center is enabled, represents the call center that the user is assigned to.

This is a relationship field.

**Refers To:** CallCenter

### City

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The city associated with the user. Up to 40 characters allowed.

### CommunityNickname

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Name used to identify the user in the Experience Cloud site.

### CompanyName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Name of the user’s company.

### ContactId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the Contact associated with this account. The Contact must have a value in the AccountId field, or an error occurs. Relationship field.

**Relationship Name:** Contact

**Relationship Type:** Lookup

**Refers To:** Contact

### Country

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The country associated with the user. Up to 80 characters allowed.

### DefaultGroupNotificationFrequency

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. The default frequency for sending the user's Chatter group email notifications when the user joins groups:. Possible values are: D —Daily Digests N —Never P —Email on Each Post W —Weekly Digests. The default value is N .

Possible values are:

-   `D`
-   `N`
-   `P`
-   `W`

### DelegatedApproverId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the user who’s a delegated approver for this user. Polymorphic relationship field.

**Refers To:** Group, User

### Department

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Company department associated with the user.

### DigestFrequency

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. Send frequency of the user’s Chatter personal email digest:. Possible values are: D —Daily N —Never W —Weekly. The default value is N .

Possible values are:

-   `D`
-   `N`
-   `W`

### Division

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Division associated with this user, similar to Department, and unrelated to DefaultDivision .

### Email

**Type:** email

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Required. User’s email address.

### EmailEncodingKey

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. Email encoding for the user:. Possible values are: Big5 —Traditional Chinese (Big5) Big5-HKSCS —Traditional Chinese Hong Kong (Big5-HKSCS) EUC-JP —Japanese (EUC) GB2312 —Simplified Chinese (GB2312) ISO-2022-JP —Japanese (JIS) ISO-8859-1 —General US & Western Europe (ISO-8859-1, ISO-LATIN-1) Shift_JIS —Japanese (Shift-JIS) UTF-8 —Unicode (UTF-8) ks_c_5601-1987 —Korean (ks_c_5601-1987) x-SJIS_0213 —Japanese (Shift-JIS_2004)

Possible values are:

-   `Big5`
-   `Big5-HKSCS`
-   `EUC-JP`
-   `GB2312`
-   `ISO-2022-JP`
-   `ISO-8859-1`
-   `ks_c_5601-1987`
-   `Shift_JIS`
-   `UTF-8`
-   `x-SJIS_0213`

### EmailPreferencesAutoBcc

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Determines whether the user receives copies of sent emails. This option applies only if compliance BCC emails aren’t enabled.

### EmailPreferencesAutoBccStayInTouch

**Type:** boolean

**Properties:** Create, Filter, Update

### EmailPreferencesStayInTouchReminder

**Type:** boolean

**Properties:** Create, Filter, Update

### EmployeeNumber

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** User’s employee number.

### EndDay

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The time of day that the user generally stops working. Used to define the times that display in the user’s calendar. This field is available in API version 63.0 and later.

Possible values are:

-   `0`
-   `1`
-   `10`
-   `11`
-   `12`
-   `13`
-   `14`
-   `15`
-   `16`
-   `17`
-   `18`
-   `19`
-   `2`
-   `20`
-   `21`
-   `22`
-   `23`
-   `3`
-   `4`
-   `5`
-   `6`
-   `7`
-   `8`
-   `9`

### Extension

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** User’s phone extension number.

### Fax

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** User’s fax number.

### FederationIdentifier

**Type:** string

**Properties:** Create, Filter, idLookup, Nillable, Sort, Update

**Description:** Indicates the value that must be listed in the Subject element of a Security Assertion Markup Language (SAML) IDP certificate to authenticate the user for a client application using single sign-on. This value must be specified if the SAML User ID Type is Assertion contains Federation ID from the User record. Otherwise, this field can’t be edited.

### FirstName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The user’s first name.

### ForecastEnabled

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the user is enabled as a forecast manager ( true ) or not ( false ). Forecast managers see forecast rollups from users below them in the forecast hierarchy. The default value is false .

### FullPhotoUrl

**Type:** url

**Properties:** Filter, Nillable, Sort

**Description:** URL for the user's profile photo. This field is available even if Chatter is disabled. The URL is updated every time a photo is uploaded and reflects the most recent photo. If a newer photo is uploaded, the URL returned for an older photo isn’t guaranteed to return a photo. Query this field for the URL of the most recent photo.

### GeocodeAccuracy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The level of accuracy of a location’s geographical coordinates compared with its physical address. A geocoding service typically provides this value based on the address’s latitude and longitude coordinates.

Possible values are:

-   `Address`
-   `Block`
-   `City`
-   `County`
-   `ExtendedZip`
-   `NearAddress`
-   `Neighborhood`
-   `State`
-   `Street`
-   `Unknown`
-   `Zip`

### HasUserVerifiedEmail

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the user's email is verified ( true ) or not ( false ). The default value is false . This field is available in API version 63.0 and later.

### HasUserVerifiedPhone

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the user's phone number is verified ( true ) or not ( false ). The default value is false. This field is available in API version 63.0 and later.

### IndividualId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the data privacy record associated with this user. This field is available if Data Protection and Privacy is enabled. This field is a relationship field.

**Relationship Name:** Individual

**Relationship Type:** Lookup

**Refers To:** Individual

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the user has access to log in ( true ) or not ( false ). You can modify a user's active status from the user interface or via the API. The default value is false .

### IsExtIndicatorVisible

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

### IsProfilePhotoActive

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether a user has a profile photo ( true ) or not ( false ). The default value is false .

### LanguageLocaleKey

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. User’s language. Possible values are: da —Danish de —German en_US —English es —Spanish es_MX —Spanish (Mexico) fi —Finnish fr —French it —Italian ja —Japanese ko —Korean nl_NL —Dutch no —Norwegian pt_BR —Portuguese (Brazil) ru —Russian sv —Swedish th —Thai zh_CN —Chinese (Simplified) zh_TW —Chinese (Traditional)

Possible values are:

-   `da`
-   `de`
-   `en_US`
-   `es`
-   `es_MX`
-   `fi`
-   `fr`
-   `it`
-   `ja`
-   `ko`
-   `nl_NL`
-   `no`
-   `pt_BR`
-   `ru`
-   `sv`
-   `th`
-   `zh_CN`
-   `zh_TW`

### LastLoginDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** Date and time when the user last logged in successfully. This value is updated if 60 seconds elapses after the user’s last login.

### LastName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The user’s last name.

### LastPasswordChangeDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** Date when the last password changed or reset.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** Timestamp of when the current user last viewed a record related to this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** Timestamp of when the current user last viewed this record. If this value is null, this record was probably referenced ( LastReferencedDate ) but not viewed.

### Latitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with Longitude to specify the geolocation of an address. Acceptable values are numbers between –90 and 90 up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### LocaleSidKey

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. Restricted picklist field whose values are named based on the language and the country, if necessary, using two-letter ISO codes:. Possible values are: af_ZA —Afrikaans (South Africa) am_ET —Amharic (Ethiopia) ar_AE —Arabic (United Arab Emirates) ar_BH —Arabic (Bahrain) ar_DZ —Arabic (Algeria) ar_EG —Arabic (Egypt) ar_IQ —Arabic (Iraq) ar_JO —Arabic (Jordan) ar_KW —Arabic (Kuwait) ar_LB —Arabic (Lebanon) ar_LY —Arabic (Libya) ar_MA —Arabic (Morocco) ar_OM —Arabic (Oman) ar_QA —Arabic (Qatar) ar_SA —Arabic (Saudi Arabia) ar_SD —Arabic (Sudan) ar_SY —Arabic (Syria) ar_TN —Arabic (Tunisia) ar_YE —Arabic (Yemen) az_AZ —Azerbaijani (Azerbaijan) be_BY —Belarusian (Belarus) bg_BG —Bulgarian (Bulgaria) bn_BD —Bangla (Bangladesh) bn_IN —Bangla (India) bs_BA —Bosnian (Bosnia & Herzegovina) ca_ES —Catalan (Spain) cs_CZ —Czech (Czechia) cy_GB —Welsh (United Kingdom) da_DK —Danish (Denmark) de_AT —German (Austria) de_BE —German (Belgium)...

Possible values are:

-   `af_ZA`
-   `am_ET`
-   `ar_AE`
-   `ar_BH`
-   `ar_DZ`
-   `ar_EG`
-   `ar_IQ`
-   `ar_JO`
-   `ar_KW`
-   `ar_LB`
-   `ar_LY`
-   `ar_MA`
-   `ar_OM`
-   `ar_QA`
-   `ar_SA`
-   `ar_SD`
-   `ar_TN`
-   `ar_YE`
-   `az_AZ`
-   `be_BY`
-   `bg_BG`
-   `bn_BD`
-   `bn_IN`
-   `bs_BA`
-   `ca_ES`
-   `cs_CZ`
-   `cy_GB`
-   `da_DK`
-   `de_AT`
-   `de_BE`
-   `de_CH`
-   `de_DE`
-   `de_LI`
-   `de_LU`
-   `dz_BT`
-   `el_CY`
-   `el_GR`
-   `en_AD`
-   `en_AE`
-   `en_AG`
-   `en_AL`
-   `en_AT`
-   `en_AU`
-   `en_BA`
-   `en_BB`
-   `en_BE`
-   `en_BG`
-   `en_BM`
-   `en_BR`
-   `en_BS`
-   `en_BW`
-   `en_BZ`
-   `en_CA`
-   `en_CH`
-   `en_CM`
-   `en_CY`
-   `en_CZ`
-   `en_DE`
-   `en_DK`
-   `en_DM`
-   `en_EE`
-   `en_ER`
-   `en_ES`
-   `en_FI`
-   `en_FJ`
-   `en_FK`
-   `en_FR`
-   `en_GB`
-   `en_GD`
-   `en_GH`
-   `en_GI`
-   `en_GM`
-   `en_GR`
-   `en_GY`
-   `en_HK`
-   `en_HR`
-   `en_HU`
-   `en_ID`
-   `en_IE`
-   `en_IL`
-   `en_IN`
-   `en_IS`
-   `en_IT`
-   `en_JM`
-   `en_JP`
-   `en_KE`
-   `en_KN`
-   `en_KR`
-   `en_KY`
-   `en_LC`
-   `en_LI`
-   `en_LR`
-   `en_LT`
-   `en_LU`
-   `en_LV`
-   `en_MC`
-   `en_ME`
-   `en_MG`
-   `en_MK`
-   `en_MT`
-   `en_MU`
-   `en_MW`
-   `en_MX`
-   `en_MY`
-   `en_NA`
-   `en_NG`
-   `en_NL`
-   `en_NO`
-   `en_NZ`
-   `en_PG`
-   `en_PH`
-   `en_PK`
-   `en_PL`
-   `en_PT`
-   `en_RO`
-   `en_RS`
-   `en_RW`
-   `en_SA`
-   `en_SB`
-   `en_SC`
-   `en_SE`
-   `en_SG`
-   `en_SH`
-   `en_SI`
-   `en_SK`
-   `en_SL`
-   `en_SX`
-   `en_SZ`
-   `en_TH`
-   `en_TO`
-   `en_TR`
-   `en_TT`
-   `en_TW`
-   `en_TZ`
-   `en_UG`
-   `en_US`
-   `en_VC`
-   `en_VU`
-   `en_WS`
-   `en_ZA`
-   `es_AD`
-   `es_AR`
-   `es_BO`
-   `es_CL`
-   `es_CO`
-   `es_CR`
-   `es_DO`
-   `es_EC`
-   `es_ES`
-   `es_GT`
-   `es_HN`
-   `es_MX`
-   `es_NI`
-   `es_PA`
-   `es_PE`
-   `es_PR`
-   `es_PY`
-   `es_SV`
-   `es_US`
-   `es_UY`
-   `es_VE`
-   `et_EE`
-   `eu_ES`
-   `fi_FI`
-   `fr_BE`
-   `fr_CA`
-   `fr_CH`
-   `fr_FR`
-   `fr_GN`
-   `fr_HT`
-   `fr_KM`
-   `fr_LU`
-   `fr_MA`
-   `fr_MC`
-   `fr_MR`
-   `fr_WF`
-   `ga_IE`
-   `gu_IN`
-   `haw_US`
-   `hi_IN`
-   `hmn_US`
-   `hr_HR`
-   `ht_HT`
-   `ht_US`
-   `hu_HU`
-   `hy_AM`
-   `in_ID`
-   `is_IS`
-   `it_CH`
-   `it_IT`
-   `iw_IL`
-   `ja_JP`
-   `ji_US`
-   `ka_GE`
-   `kk_KZ`
-   `kl_GL`
-   `km_KH`
-   `kn_IN`
-   `ko_KR`
-   `ky_KG`
-   `lb_LU`
-   `lo_LA`
-   `lt_LT`
-   `lu_CD`
-   `lv_LV`
-   `mi_NZ`
-   `mk_MK`
-   `ml_IN`
-   `mr_IN`
-   `ms_BN`
-   `ms_MY`
-   `mt_MT`
-   `my_MM`
-   `ne_NP`
-   `nl_AW`
-   `nl_BE`
-   `nl_NL`
-   `nl_SR`
-   `no_NO`
-   `pa_IN`
-   `pl_PL`
-   `ps_AF`
-   `pt_AO`
-   `pt_BR`
-   `pt_CV`
-   `pt_MZ`
-   `pt_PT`
-   `pt_ST`
-   `rm_CH`
-   `rn_BI`
-   `ro_MD`
-   `ro_RO`
-   `ru_AM`
-   `ru_BY`
-   `ru_KG`
-   `ru_KZ`
-   `ru_LT`
-   `ru_MD`
-   `ru_PL`
-   `ru_RU`
-   `ru_UA`
-   `sh_BA`
-   `sh_CS`
-   `sh_ME`
-   `sk_SK`
-   `sl_SI`
-   `sm_US`
-   `sm_WS`
-   `so_DJ`
-   `so_SO`
-   `sq_AL`
-   `sr_BA`
-   `sr_CS`
-   `sr_RS`
-   `sv_FI`
-   `sv_SE`
-   `sw_KE`
-   `ta_IN`
-   `ta_LK`
-   `te_IN`
-   `tg_TJ`
-   `th_TH`
-   `ti_ET`
-   `tl_PH`
-   `tr_TR`
-   `uk_UA`
-   `ur_PK`
-   `uz_LATN_UZ`
-   `vi_VN`
-   `xh_ZA`
-   `yo_BJ`
-   `zh_CN`
-   `zh_CN_PINYIN`
-   `zh_CN_STROKE`
-   `zh_HK`
-   `zh_HK_STROKE`
-   `zh_MO`
-   `zh_MY`
-   `zh_SG`
-   `zh_TW`
-   `zh_TW_STROKE`
-   `zu_ZA`

### Longitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with Latitude to specify the geolocation of an address. Acceptable values are numbers between –180 and 180 up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### ManagerId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the user who manages this user. This field is a Relationship field.

**Relationship Name:** Manager

**Relationship Type:** Lookup

**Refers To:** User

### MediumBannerPhotoUrl

**Type:** url

**Properties:** Filter, Nillable, Sort

**Description:** The URL for the medium-sized user profile banner photo.

### MediumPhotoUrl

**Type:** url

**Properties:** Filter, Nillable, Sort

**Description:** Url for medium profile photo

### MobilePhone

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The user’s mobile device number.

### Name

**Type:** string

**Properties:** Filter, Group, Sort

**Description:** Concatenation of FirstName and LastName . Limited to 203 characters, including whitespaces.

### NumberOfFailedLogins

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** The number of failed login attempts for the user’s account. When the maximum number of failed login attempts is reached, the counter resets and the user’s account is locked. If there’s a successful login before the maximum number of failed login attempts is reached, the counter resets and the user’s account remains unlocked.

### OfflinePdaTrialExpirationDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date and time when the Sales Anywhere trial expires.

### OfflineTrialExpirationDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date and time when the user’s Connect Offline trial expires.

### OutOfOfficeMessage

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** Out of office message

### PasswordExpirationDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date and time when the user’s password expires. This field is available in API version 63.0 and later.

### Phone

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The user’s phone number.

### PostalCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The user’s postal or ZIP code. Label is Zip/Postal Code.

### ProfileId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. ID of the user’s Profile. Use this value to cache metadata based on profile. In earlier releases, this was RoleId . This field is a Relationship field.

**Relationship Name:** Profile

**Relationship Type:** Lookup

**Refers To:** Profile

### ReceivesAdminInfoEmails

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the user receives email for administrators from Salesforce ( true ) or not ( false ). The default value is false .

### ReceivesInfoEmails

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the user receives informational email from Salesforce true ) or not ( false ). The default value is false .

### SenderEmail

**Type:** email

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The email address used as the From address when the user sends emails. This address is the same value shown in Setup on the My Email Settings page.

### SenderName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name used as the email sender when the user sends emails. This name is the same value shown in Setup on the My Email Settings page.

### Signature

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The signature text added to emails. This text is the same value shown in Setup on the My Email Settings page.

### SmallBannerPhotoUrl

**Type:** url

**Properties:** Filter, Nillable, Sort

**Description:** The URL for the small user profile banner photo.

### SmallPhotoUrl

**Type:** url

**Properties:** Filter, Nillable, Sort

**Description:** The URL for a thumbnail of the user's profile photo. This field is available even if Chatter is disabled.

### StartDay

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The time of day that the user generally starts working. Used to define the times that display in the user’s calendar. This field is available in API version 63.0 and later.

Possible values are:

-   `0`
-   `1`
-   `10`
-   `11`
-   `12`
-   `13`
-   `14`
-   `15`
-   `16`
-   `17`
-   `18`
-   `19`
-   `2`
-   `20`
-   `21`
-   `22`
-   `23`
-   `3`
-   `4`
-   `5`
-   `6`
-   `7`
-   `8`
-   `9`

### State

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The state associated with the User. Up to 80 characters allowed.

### StayInTouchNote

**Type:** string

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Stay-in-Touch email note.

### StayInTouchSignature

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Stay-in-Touch email signature.

### StayInTouchSubject

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Stay-in-Touch email subject.

### Street

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The street address associated with the User.

### SuAccessExpirationDate

**Type:** date

**Properties:** Filter, Group, Nillable, Sort

**Description:** The expiration date for allowing Salesforce Customer Support to log in as this user with Login As functionality. After this date, the user must grant login access to Salesforce Customer Support again. This field is available in API version 63.0 or later.

### TimeZoneSidKey

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. This field is a restricted picklist field. A User time zone affects the offset used when displaying or entering times in the user interface. But the API doesn’t use a User time zone when querying or setting values. Possible values are: Africa/Abidjan —(GMT+00:00) Greenwich Mean Time (Africa/Abidjan) Africa/Accra —(GMT+00:00) Greenwich Mean Time (Africa/Accra) Africa/Addis_Ababa —(GMT+03:00) East Africa Time (Africa/Addis_Ababa) Africa/Algiers —(GMT+01:00) Central European Standard Time (Africa/Algiers) Africa/Asmera —(GMT+03:00) East Africa Time (Africa/Asmera) Africa/Bamako —(GMT+00:00) Greenwich Mean Time (Africa/Bamako) Africa/Bangui —(GMT+01:00) West Africa Standard Time (Africa/Bangui) Africa/Banjul —(GMT+00:00) Greenwich Mean Time (Africa/Banjul) Africa/Bissau —(GMT+00:00) Greenwich Mean Time (Africa/Bissau) Africa/Blantyre —(GMT+02:00) Central Africa Time (Africa/Blantyre) Africa/Brazzaville —(GMT+01:00) West Africa...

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

### Title

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** User’s business title. For example, Vice President.

### UserPermissionsAvantgoUser

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPermissionsCallCenterAutoLogin

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Required if Salesforce CRM Call Center is enabled. Indicates whether the user is enabled to use the auto login feature of the call center (true) or not (false).

### UserPermissionsInteractionUser

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates whether the user can run flows or not. Label is Flow User.

### UserPermissionsMarketingUser

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Required. Indicates whether the user is enabled to manage campaigns in the user interface (true) or not (false). Label is Marketing User.

### UserPermissionsOfflineUser

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Required. Indicates whether the user is enabled to use Offline Edition (true) or not (false). Label is Offline User.

### UserPermissionsSFContentUser

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates whether the user is allocated one Salesforce CRM Content User License (true) or not (false). Label is Salesforce CRM Content User. The Salesforce CRM Content User license grants the user access to the Salesforce CRM Content application.

### UserPreferencesActionLauncherEinsteinGptConsent

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesActivityRemindersPopup

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, a reminder window automatically opens when an activity reminder is due. Corresponds to the Trigger alert when reminder comes due checkbox at the Reminders page in the personal settings in the user interface.

### UserPreferencesApexPagesDeveloperMode

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, indicates that the user has enabled developer mode for editing Visualforce pages and controllers.

### UserPreferencesAssistiveActionsEnabledInActionLauncher

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesCacheDiagnostics

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesContentEmailAsAndWhen

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When false, a user with Salesforce CRM Content subscriptions receives a once-daily email summary if activity occurs on the subscribed content, libraries, tags, or authors. To receive email, the UserPreferencesContentNoEmail field must also be false. The default value is false. Note: This field is only visible when Salesforce CRM Content is enabled.

### UserPreferencesContentNoEmail

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When false, a user with Salesforce CRM Content subscriptions receives email notifications if activity occurs on the subscribed content, libraries, tags, or authors. To receive real-time email alerts, set this field to false and set the UserPreferencesContentEmailAsAndWhen field to true. The default value is false. Note: This field is only visible when Salesforce CRM Content is enabled.

### UserPreferencesCreateLEXAppsWTShown

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesDisableAllFeedsEmail

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When false, the user automatically receives email for all updates to Chatter feeds, based on the types of feed emails and digests the user has enabled.

### UserPreferencesDismissPersonalSpaceLegalMessage

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesDismissRecordChannelsSuggestedObjects

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesDismissReuseUpdateReminderModal

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesEnableLwrLexPilot

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesEventRemindersCheckboxDefault

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, a reminder popup is automatically set on the user's events. Corresponds to the By default, set reminder on Events to... checkbox on the Reminders page in the user interface. This field is related to UserPreference and customizing activity reminders.

### UserPreferencesExcludeMailAppAttachments

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesFavoritesShowTopFavorites

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesFavoritesWTShown

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesGlobalNavBarWTShown

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesGlobalNavGridMenuWTShown

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesHasCelebrationBadge

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesHasSentWarningEmail

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesHasSentWarningEmail238

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesHasSentWarningEmail240

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesHideBiggerPhotoCallout

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, users can choose to hide the callout text below the large profile photo.

### UserPreferencesHideBrowseProductRedirectConfirmation

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesHideCSNDesktopTask

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, the Chatter recommendations panel never displays the recommendation to install Chatter Desktop.

### UserPreferencesHideCSNGetChatterMobileTask

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, the Chatter recommendations panel never displays the recommendation to install Chatter Mobile.

### UserPreferencesHideChatterOnboardingSplash

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, the initial Chatter onboarding prompts don’t appear.

### UserPreferencesHideEndUserOnboardingAssistantModal

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Reserved for future use.

### UserPreferencesHideLightningMigrationModal

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Reserved for future use.

### UserPreferencesHideManagedEcaMobilePubModal

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesHideOnlineSalesAppTabVisibilityRequirementsModal

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesHideOnlineSalesAppWelcomeMat

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesHideS1BrowserUI

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Controls the interface that the user sees when logging in to Salesforce from a supported mobile browser. If false, the user is automatically redirected to the Salesforce mobile web. If true, the user sees the full Salesforce site. The default value is false. Label is Salesforce User.

### UserPreferencesHideSecondChatterOnboardingSplash

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, the secondary Chatter onboarding prompts don’t appear.

### UserPreferencesHideSfxWelcomeMat

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Controls whether a user sees the Lightning Experience new user message. That message welcomes users to the new interface and provides step-by-step instructions that describe how to return to Salesforce Classic.

### UserPreferencesLightningExperiencePreferred

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, redirects the user to the Lightning Experience interface. Label is Switch to Lightning Experience.

### UserPreferencesLiveAgentMiawSetupDeflection

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, disables the pop-up to deflect users on Chat setup nodes to the Messaging setup. The default value is false.

### UserPreferencesNativeEmailClient

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Use this field to set a default email preference for the user’s native email client. This field is available in API version 47.0 and later. The default value is false, corresponding to the Salesforce docked email composer.

### UserPreferencesNewLightningReportRunPageEnabled

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesPathAssistantCollapsed

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, Sales Path appears collapsed or hidden to the user.

### UserPreferencesPreviewCustomTheme

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesPreviewLightning

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesReceiveNoNotificationsAsApprover

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Controls email notifications from the approval process for approvers. If true, emails are disabled. If false, emails are enabled. The default value is false. Note: The Receive Approval Request Emails setting in the UI controls this field and the UserPreferencesReceiveNotificationsAsDelegatedApprover field.

### UserPreferencesReceiveNotificationsAsDelegatedApprover

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Controls email notifications from the approval process for delegated approvers. If true, emails are enabled. If false, emails are disabled. The default value is false. Note: The Receive Approval Request Emails setting in the UI controls this field and the UserPreferencesReceiveNoNotificationsAsApprover field.

### UserPreferencesRecordHomeReservedWTShown

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesRecordHomeSectionCollapseWTShown

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesReminderSoundOff

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, a sound automatically plays when an activity reminder is due. Corresponds to the Play a reminder sound checkbox on the Reminders page in the user interface.

### UserPreferencesReverseOpenActivitiesView

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesSRHOverrideActivities

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesShowCityToExternalUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the city field in the user’s contact information. City is visible only to internal members of the user’s organization when: This field is false. When false, this field returns the value #N/A. City is visible to external members in an Experience Cloud site when: This field is true, or This field is false but UserPreferencesShowCityToGuestUsers is true, which overrides this field’s value. External users are users with Community, Customer Portal, or partner portal licenses. The default value is false.

### UserPreferencesShowCityToGuestUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the city field in the user’s contact information. When true, city is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When false, this field returns the value #N/A. When true, this field overrides the value false in UserPreferencesShowCityToExternalUsers, making the user’s city visible to external members. The default value is false.

### UserPreferencesShowCountryToExternalUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the country field in the user’s contact information. Country is visible only to internal members of the user’s organization when: This field is false. When false, this field returns the value #N/A. Country is visible to external members in an Experience Cloud site when: This field is true, or This field is false but UserPreferencesShowCountryToGuestUsers is true, which overrides this field’s value. External users are users with Community, Customer Portal, or partner portal licenses. The default value is false.

### UserPreferencesShowCountryToGuestUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the country field in the user’s contact information. When true, country is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When false, this field returns the value #N/A. When true, this field overrides the value false in UserPreferencesShowCountryToExternalUsers, making the user’s country visible to external members. The default value is false.

### UserPreferencesShowEmailToExternalUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the email address field in the user’s contact information. Email address is visible only to internal members of the user’s organization when this field is false. Email address is visible to external members in an Experience Cloud site when this field is true. External users are users with Community, Customer Portal, or partner portal licenses. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesShowEmailToGuestUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the email address field in the user’s contact information. When true, the email address is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When true, this field overrides the value false in UserPreferencesShowEmailToExternalUsers, making the user’s email address visible to guests. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesShowFaxToExternalUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the fax number field in the user’s contact information. Fax number is visible only to internal members of the user’s organization when this field is false. Fax number is visible to external members in an Experience Cloud site when this field is true. External users are users with Community, Customer Portal, or partner portal licenses. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesShowFaxToGuestUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the fax number field in the user’s contact information. When true, the fax number field is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When true, this field overrides the value false in UserPreferencesShowFaxToExternalUsers, making the user’s fax number visible to guests. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesShowForecastingChangeSignals

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesShowForecastingRoundedAmounts

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesShowManagerToExternalUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the manager field in the user’s contact information. Manager is visible only to internal members of the user’s organization when this field is false. Manager is visible to external members in an Experience Cloud site when this field is true. External users are users with Community, Customer Portal, or partner portal licenses. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesShowManagerToGuestUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the manager field in the user’s contact information. When true, the manager field is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When true, this field overrides the value false in UserPreferencesShowManagerToExternalUsers, making the user’s manager visible to guests. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesShowMobilePhoneToExternalUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the mobile device number field in the user’s contact information. The number is visible only to internal members of the user’s organization when this field is false. The number is visible to external members in an Experience Cloud site when this field is true. External users are users with Community, Customer Portal, or partner portal licenses. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesShowMobilePhoneToGuestUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the mobile phone field in the user’s contact information. When true, the mobile phone field is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When true, this field overrides the value false in UserPreferencesShowMobilePhoneToExternalUsers, making the user’s mobile phone visible to guests. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesShowPostalCodeToExternalUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the postal or ZIP code field in the user’s contact information. Postal code is visible only to internal members of the user’s organization when: This field is false. When false, this field returns the value #N/A. Postal code is visible to external members in an Experience Cloud site when: This field is true, or This field is false but UserPreferencesShowPostalCodeToGuestUsers is true, which overrides this field’s value. External users are users with Community, Customer Portal, or partner portal licenses. The default value is false.

### UserPreferencesShowPostalCodeToGuestUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the postal or ZIP code field in the user’s contact information. When true, postal code is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When false, this field returns the value #N/A. When true, this field overrides the value false in UserPreferencesShowPostalCodeToExternalUsers, making the user’s postal code visible to external members. The default value is false.

### UserPreferencesShowProfilePicToGuestUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the user’s profile photo. When true, the photo is visible to guest users in an Experience Cloud site. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When false, this field returns the stock photo. The default value is false.

### UserPreferencesShowStateToExternalUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the state field in the user’s contact information. State is visible only to internal members of the user’s organization when: This field is false. When false, this field returns the value #N/A. State is visible to external members in an Experience Cloud site when: This field is true, or This field is false but UserPreferencesShowStateToGuestUsers is true, which overrides this field’s value. External users are users with Community, Customer Portal, or partner portal licenses. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesShowStateToGuestUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the state field in the user’s contact information. When true, state is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When false, this field returns the value #N/A. When true, this field overrides the value false in UserPreferencesShowStateToExternalUsers, making the user’s state visible to external members. The default value is false.

### UserPreferencesShowStreetAddressToExternalUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the street address field in the user’s contact information. The address is visible only to internal members of the user’s organization when this field is false. The address is visible to external members in an Experience Cloud site when this field is true. External users are users with Community, Customer Portal, or partner portal licenses. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesShowStreetAddressToGuestUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the street address field in the user’s contact information. When true, the street address field is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When true, this field overrides the value false in UserPreferencesShowStreetAddressToExternalUsers, making the user’s street address visible to guests. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesShowTerritoryTimeZoneShifts

**Type:** boolean

**Properties:** Create, Filter, Update

### UserPreferencesShowTitleToExternalUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the business title field in the user’s contact information. Title is visible only to internal members of the user’s organization when: This field is false. When false, this field returns the value #N/A. Title is visible to external members in an Experience Cloud site when: This field is true, or This field is false but UserPreferencesShowTitleToGuestUsers is true, which overrides this field’s value. External users are users with Community, Customer Portal, or partner portal licenses. The default value is true.

### UserPreferencesShowTitleToGuestUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the business title field in the user’s contact information. When true, title is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When false, this field returns the value #N/A. When true, this field overrides the value false in UserPreferencesShowTitleToExternalUsers, making the user’s title visible to external members. The default value is false.

### UserPreferencesShowWorkPhoneToExternalUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the work phone number field in the user’s contact information. The number is visible only to internal members of the user’s organization when this field is false. The number is visible to external members in an Experience Cloud site when this field is true. External users are users with Community, Customer Portal, or partner portal licenses. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesShowWorkPhoneToGuestUsers

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** Indicates the visibility of the work phone field in the user’s contact information. When true, the work phone field is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When true, this field overrides the value false in UserPreferencesShowWorkPhoneToExternalUsers, making the user’s work phone visible to guests. When false, this field returns the value #N/A. The default value is false.

### UserPreferencesSuppressEventSFXReminders

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, event reminders don’t appear. Corresponds to the Show event reminders in Lightning Experience checkbox on the Activity Reminders page in the user interface. This field is related to UserPreference and customizing activity reminders.

### UserPreferencesSuppressTaskSFXReminders

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, task reminders don’t appear. Corresponds to the Show task reminders in Lightning Experience checkbox on the Activity Reminders page in the user interface. This field is related to UserPreference and customizing activity reminders.

### UserPreferencesTaskRemindersCheckboxDefault

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, a reminder popup is automatically set on the user's tasks. Corresponds to the By default, set reminder on Tasks to... checkbox on the Reminders page in the user interface. This field is related to UserPreference and customizing activity reminders.

### UserPreferencesUserDebugModePref

**Type:** boolean

**Properties:** Create, Filter, Update

**Description:** When true, the Lightning Component framework executes in debug mode for the user. Corresponds to the Debug Mode checkbox on the Advanced User Details page of personal settings in the user interface.

### UserRoleId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the user’s UserRole. This field is a relationship field.

**Relationship Name:** UserRole

**Relationship Type:** Lookup

**Refers To:** UserRole

### UserType

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Type of user who can access the record:. Possible values are: CspLitePortal —High Volume Portal CustomerSuccess —Customer Portal User Guest PowerCustomerSuccess —Customer Portal Manager PowerPartner —Partner SelfService —Self Service Standard

Possible values are:

-   `CsnOnly`
-   `CspLitePortal`
-   `CustomerSuccess`
-   `Guest`
-   `PowerCustomerSuccess`
-   `PowerPartner`
-   `SelfService`
-   `Standard`

### Username

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Name of the user.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[UserHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[UserOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[UserShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
