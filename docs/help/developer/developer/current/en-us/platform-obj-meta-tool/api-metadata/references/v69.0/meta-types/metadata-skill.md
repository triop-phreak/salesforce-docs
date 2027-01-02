---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 114dfdddfa1f3510cd45230ab6eef826e2709a1630552fc395d5032fc9e392bb
title: Skill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-skill.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-skill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1df637621fd95816130c23a205ceb037041d4bad667ca773f84d34f5fbf1fdf9
products:
  - Salesforce Platform
---
# Skill

Represents the settings for a skill used for field service or to route chats to agents in Chat, such as the name of the skill and which agents the skills are assigned to.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Skill values are stored in the `<developer_name>.skill` file in the `skills` directory.

## Version

Introduced in API version 28.0.

## Fields

### assignments

- **Type:** [SkillAssignments](#skillassignments-type)
- **Required:** No
- **Description:** Specifies how skills are assigned to Chat users. Skills can be assigned to sets of users or sets of profiles.

### description

- **Type:** string
- **Required:** No
- **Introduced:** API version 38.0
- **Description:** Specifies the description of the skill.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Specifies the name of the skill.

### skillType

- **Type:** string
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Specifies the skill type, such as language or department, associated with the skill.

## SkillAssignments Type

Represents which users and user profiles to whom specific skills are assigned.

### Fields

#### profiles

- **Type:** [SkillProfileAssignments](#skillprofileassignments-type)
- **Required:** No
- **Description:** Specifies the profiles that are associated with a specific skill.

#### users

- **Type:** [SkillUserAssignments](#skilluserassignments-type)
- **Required:** No
- **Description:** Specifies the users that are associated with a specific skill.

## SkillProfileAssignments Type

Represents the profiles that are associated with a specific skill.

### Fields

#### profile

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the custom name of the profile associated with a specific skill.

## SkillUserAssignments Type

Represents the users that are associated with a specific skill.

### Fields

#### user

- **Type:** string[]
- **Required:** No
- **Description:** Specifies the username of the user associated with a specific skill.

## Declarative Metadata Sample Definition

This is a sample of a `skill` file.

```
<?xml version="1.0" encoding="UTF-8"?>
<Skill xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>My Skill 1</label>
    <assignments>
        <profiles>
            <profile>LiveAgentOperator</profile>
            <profile>LiveAgentSupervisor</profile>
        </profiles>
        <users>
            <user>jdoe@acme.com</user>
        </users>
    </assignments>
</Skill>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

