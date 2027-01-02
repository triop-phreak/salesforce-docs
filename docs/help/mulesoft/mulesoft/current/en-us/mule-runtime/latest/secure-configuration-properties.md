---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1d87d8a93b0b1c15907e73352ddd7db498b0639367b8a357f63c122efd6c98b4
title: Secure Configuration Properties
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/secure-configuration-properties.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/secure-configuration-properties
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 066d3ce0d8ea6623b521ccd30f59dbcb7c0b84871ea40cf620518a0be3a15fe8
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.13"
latest: true
---
---
product: Mule Runtime
version: 4.13
is-latest-version: true
---

# Secure Configuration Properties

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can encrypt configuration properties as another security level for your applications. To create
secure configuration properties, review the following process:

1.  Create a secure configuration properties file.

2.  Define secure properties in the file by enclosing the encrypted values between the sequence
    `![value]`.

3.  Configure the file in the project with the Mule Secure Configuration Properties Extension
    module. The file must point to or include the decryption key.

## Attributes

Before you create a secure properties file and define its properties, review the secure
configuration properties attributes and encrypting attributes used in the process:

<table><caption>Table 1. Secure Configuration Properties Attributes</caption> <colgroup><col> <col></colgroup><thead><tr><th>Attribute Name</th><th>Description</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>A unique name for your global secure configuration properties.</p></td></tr><tr><td><p>Key</p></td><td><p>A word or phrase that you specify to unlock the properties value. For example, <code>${production.myproperty}</code> instructs the Mule runtime engine to demand the key at runtime.</p></td></tr><tr><td><p>File</p></td><td><p>The location of the file that the key unlocks.</p></td></tr><tr><td><p>Encoding</p></td><td><p>Encoding of the file that the key unlocks. The default value is UTF-8.</p></td></tr><tr><td><p>File Level Encryption</p></td><td><p>Set to <code>true</code> if the file itself is entirely encrypted. Default value is <code>false</code>.</p></td></tr></tbody></table>

<table><caption>Table 2. Secure Configuration Properties Encrypting Attributes</caption> <colgroup><col> <col></colgroup><thead><tr><th>Attribute Name</th><th>Description</th></tr></thead><tbody><tr><td><p>Algorithm</p></td><td><p>The algorithm you use to encrypt the content of the property. See <a href="#supported_algorithms">Supported Algorithms</a> for a complete list.</p></td></tr><tr><td><p>Mode</p></td><td><p>The procedure that lets the Mule runtime engine repeatedly use a block cipher with a single key. See <a href="#supported_modes">Supported Modes</a> for a full list.</p></td></tr><tr><td><p>Use random IVs</p></td><td><p>Set this attribute to <code>true</code> to use random initialization vectors (IVs). If this option is set to <code>true</code>, the decryption algorithm assumes IVs are prepended to the ciphertext during decryption operations.</p></td></tr></tbody></table>

## Create a Secure Configuration Properties File

The first task in securing configuration properties is to create a YAML configuration file (`.yaml`)
or a Spring-formatted Properties file (`.properties`), where you define the properties. The Mule
Secure Configuration Properties Extension module enables you to configure YAML or Properties file
types.

You can create secure configuration properties files either in `src/main/resources` in your Mule
project, or by using absolute paths.

## Define Secure Configuration Properties in the File

Define secure properties in the file by enclosing the encrypted values between the sequence
`![value]` with no spaces or characters before or after the closing bracket (`]`). Trailing spaces
cause decryption to fail.

The file can contain both encrypted and nonencrypted values that you can use anywhere in the Mule
application.

> [!IMPORTANT] Secure access to the operating system. Anyone who runs a `ps` command or views a Java
> console can see the decrypted values that the Mule app stores in memory.

The following `file1.yaml` example contains both encrypted and nonencrypted configuration properties
values:

encrypted: value1: "!\[nHWo5JhNAYM+TzxqeHdRDXx15Q5R56YVGiQgXCoBCew=\]" value2:
"!\[nHWo6XyCADP+TzxqeHdRDXx15Q5R56YVGiQgXCoDFaj=\]"

testPropertyA: "testValueA" testPropertyB: "testValueB"

> [!NOTE] Enclose the encrypted value in quotes so that the system reads it as a string.

The following `file1.properties` example contains the configuration properties used in the previous
example but uses a Spring-formatted properties file:

encrypted.value1=!\[nHWo5JhNAYM+TzxqeHdRDXx15Q5R56YVGiQgXCoBCew=\]
encrypted.value2=!\[nHWo6XyCADP+TzxqeHdRDXx15Q5R56YVGiQgXCoDFaj=\]

testPropertyA=testValueA testPropertyB=testValueB

## Encrypt Properties Using the Secure Properties Tool

Use the Secure Properties Tool to encrypt or decrypt text strings, values inside a properties file,
or all the contents of a properties file.

Verify that you have the latest available version of this tool to use all the functions detailed in
this article.

[Secure Properties Tool Jar file](https://docs.mulesoft.com/mule-runtime/latest/_attachments/secure-properties-tool.jar).  
The Secure Properties Tool supports OpenJDK 8, 11, and 17.

> [!NOTE] To avoid issues, use the syntax and the JAR file provided in this article. Also, the tool
> doesn’t support the hash character `#` in the input text.

> [!IMPORTANT] The Secure Properties Tool JAR file is the only supported method for encrypting
> properties. It runs locally, so your keys and values are never sent over the network. Web-based
> interfaces for Secure Properties are internally maintained convenience tools and aren’t officially
> supported MuleSoft services. They have no guaranteed uptime or SLA, and you may experience
> intermittent outages or errors (for example, 504 Gateway Timeout). MuleSoft doesn’t support
> third-party or web-hosted encryption tools.

See [Parameters Reference](#parameter-reference) for a complete list and definition of all accepted
parameters.

### Encrypt Text Strings

Use the following syntax to encrypt or decrypt a text string provided as a parameter:

```console.linenums
java -cp secure-properties-tool.jar com.mulesoft.tools.SecurePropertiesTool \
<method> \
<operation> \
<algorithm> \
<mode> \
<key> \
<value> \
--use-random-iv [optional]
```

- Set `<method>` to `string` to configure the tool to process a text string.

- Specify the other parameters to perform your desired operation.

For example, if you run:

```console.linenums
java -cp secure-properties-tool.jar com.mulesoft.tools.SecurePropertiesTool \
string \
encrypt \
Blowfish \
CBC \
mulesoft \
"some value to encrypt"
```

The tool returns:

```console.linenums
8q5e1+jy0cND2iV2WPThahmz6XsDwB6Z
```

> [!NOTE] In POSIX shells, such as bash, sh, and zsh, the `$` character triggers variable expansion
> (for example, `$HOME` or `$USER`). If your key or value contains `$` or other special characters,
> wrap it in single quotes, not double quotes, or escape each special character with `\`. Otherwise,
> the shell modifies the string before the tool receives it, and the tool encrypts a different value
> than you intended.
>
> For example:
>
> ```console.linenums
> java -cp secure-properties-tool.jar com.mulesoft.tools.SecurePropertiesTool \
> string \
> encrypt \
> Blowfish \
> CBC \
> mulesoft \
> 'jFT8mP$VL6+v^EVr2SQ'
> ```

### Encrypt Files

In addition to processing strings, the encryption tool processes `.yaml` or `.properties` files. You
can encrypt or decrypt the values inside a properties file, or all the file’s content.

#### Encrypt Properties Inside a File

Use the following syntax to encrypt or decrypt all values inside a properties file:

```console.linenums
java -cp secure-properties-tool.jar com.mulesoft.tools.SecurePropertiesTool \
<method> \
<operation> \
<algorithm> \
<mode> \
<key> \
<input file> \
<output file> \
--use-random-iv [optional]
```

- Set `<method>` to `file`.

- Set `<input file>` to the properties file to process.

- Set `<output file>` to the file that’s generated after the process.

- Specify the other parameters to perform your desired operation.

For example, consider the file `example_in.yaml` with the following content:

```yaml
properties:
  example1:
    value: "Muleman is here"
  example2: "Max the mule"
```

If you run:

```console.linenums
java -cp secure-properties-tool.jar com.mulesoft.tools.SecurePropertiesTool \
file \
encrypt \
Blowfish \
CBC \
mulesoft \
example_in.yaml \
example_out.yaml
```

The tool generates the file `example_out.yaml` with the following content:

```yaml
properties:
  example1:
    value: "![qCReIPK3jcqD7WR84ISSIQ==]"
  example2: "![En8lII21ZHrdIaINw0+mSA==]"
```

#### Encrypt All the Content of a File

Use the following syntax to encrypt or decrypt all the content of a properties file:

```console.linenums
java -cp secure-properties-tool.jar com.mulesoft.tools.SecurePropertiesTool \
<method> \
<operation> \
<algorithm> \
<mode> \
<key> \
<input file> \
<output file>
--use-random-iv [optional]
```

- Set `<method>` to `file-level`.

- Set `<input file>` to the properties file to process.

- Set `<output file>` to the file that’s generated after the process.

- Specify the other parameters to perform your desired operation.

For example, consider the file `example_in.yaml` with the following content:

```yaml
properties:
  example1:
    value: "Muleman is here"
  example2: "Max the mule"
```

If you run:

```console.linenums
java -cp secure-properties-tool.jar com.mulesoft.tools.SecurePropertiesTool \
file-level \
encrypt \
Blowfish \
CBC \
mulesoft \
example_in.yaml \
example_out.yaml
```

The tool generates the file `example_out.yaml` with the following content:

```txt
k/J1EHyxJagOcyQELoaqIDCzzKc1bLGJiHY2dv6jzuhtVpP1LTlgK3y8EH7OkK5iuuu8kik3P5dCDMixZXwn/EV6xbUwLFKnEb4x1pUX6aopLP/KULm0pQ==
```

### Parameters Reference

<table><colgroup><col> <col></colgroup><thead><tr><th>Parameter</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>&lt;method&gt;</code></p></div></div></td><td><div><div><p>Sets the encryption or decryption method. Accepted values are:</p></div><table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p><code>string</code></p></div></div></td><td><div><div><p>Encrypts a single text string provided as parameter <code>&lt;value&gt;</code>.</p></div></div></td></tr><tr><td><div><div><p><code>file</code></p></div></div></td><td><div><div><p>Encrypts the value of each property set in the properties file provided as parameter <code>&lt;input file&gt;</code>.</p></div></div></td></tr><tr><td><div><div><p><code>file-level</code></p></div></div></td><td><div><div><p>Encrypts all the content of the properties file provided as parameter <code>&lt;input file&gt;</code>.</p></div></div></td></tr></tbody></table></div></td></tr><tr><td><div><div><p><code>&lt;operation&gt;</code></p></div></div></td><td><div><div><p>Sets the operation to perform. Accepted values are:</p></div><table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p><code>encrypt</code></p></div></div></td><td><div><div><p>Sets the operation to encryption.</p></div></div></td></tr><tr><td><div><div><p><code>decrypt</code></p></div></div></td><td><div><div><p>Sets the operation to decryption.</p></div></div></td></tr></tbody></table></div></td></tr><tr><td><div><div><p><code>&lt;algorithm&gt;</code></p></div></div></td><td><div><div><p>Specifies the algorithm to use during the operation.<br>See <a href="#supported_algorithms">Supported Algorithms</a> for a complete list.</p></div></div></td></tr><tr><td><div><div><p><code>&lt;mode&gt;</code></p></div></div></td><td><div><div><p>Specifies the mode to use during the operation.<br>See <a href="#supported_modes">Supported Modes</a> for a full list.</p></div></div></td></tr><tr><td><div><div><p><code>&lt;key&gt;</code></p></div></div></td><td><div><div><p>Specifies the word used to lock or unlock the file or value during the operation.<br>If you use the <code>$</code> character in your key, precede it with <code>\</code>. For example, to use key <code>myKey#$%123</code>, specify the <code>&lt;key&gt;</code> parameter as <code>myKey#\$%123</code>. Alternatively, wrap the key in single quotes. See <a href="#special-characters">special characters in keys and values</a>.</p></div></div></td></tr><tr><td><div><div><p><code>&lt;value&gt;</code></p></div></div></td><td><div><div><p>Specifies the string value that’s encrypted or decrypted during the <code>string</code> operation.<br>If the value contains <code>$</code> or other special characters, wrap it in single quotes or escape the special characters. See <a href="#special-characters">special characters in keys and values</a>.</p></div></div></td></tr><tr><td><div><div><p><code>&lt;use random IV&gt;</code></p></div></div></td><td><div><div><p>Specifies if the operation uses random initialization vectors (IVs).</p></div></div></td></tr><tr><td><div><div><p><code>&lt;input file&gt;</code></p></div></div></td><td><div><div><p>Specifies the properties file that’s encrypted or decrypted during the <code>file</code> or <code>file-level</code> operation.</p></div></div></td></tr><tr><td><div><div><p><code>&lt;output file&gt;</code></p></div></div></td><td><div><div><p>Specifies the encrypted or decrypted properties file that’s created after the <code>file</code> or <code>file-level</code> operation.</p></div></div></td></tr></tbody></table>

## Configure the File in the Project

You can configure a secure properties file both in standalone XML or in Anypoint Studio, with the
Mule Secure Configuration Properties Extension module available from
[Exchange](https://anypoint.mulesoft.com/exchange/com.mulesoft.modules/mule-secure-configuration-property-module/).

### Configure the File with the Extension Module in XML

In your XML flow, use the module `<secure-properties:config>` to configure the file. Review the
following example:

**Secure Configuration Properties with Default Values**

```xml
<secure-properties:config key="${runtime.property}"
  file="file1.yaml" name="test">
    <secure-properties:encrypt/>
</secure-properties:config>

<global-property name="prop" value="my-${secure::property.key1}"/>
```

- The `<secure-properties:encrypt>` tag is required even when using the default values.

- The prefix `secure::` is required for loading the key.

  > [!NOTE] Use the `secure::` prefix to access all values inside a secure properties file, even if
  > the values aren’t encrypted. Doing this enables you to switch between files (or environments)
  > without changing the entire configuration.

- At deployment time, a decryption key is passed into the Mule runtime engine as a system
  environment variable `runtime.property`. This property must be the exact key used to encrypt the
  values stored in the `file1.yaml` file.

- The default encryption algorithm and mode is used.

- If the actual (decrypted) value of the property `property.key1` is, for example, `"property"`, the
  value of the property `prop` is `"my-property"`.

You can also change the encryption algorithm and crypto mode by setting additional attributes of the
`<secure-properties:encrypt>` tag:

**Secure Configuration Properties with Custom Values**

```xml
<secure-properties:config key="${runtime.property}"
  file="file1.properties" name="test">
    <secure-properties:encrypt algorithm="AES" mode="CBC" useRandomIVs="true"/>
</secure-properties:config>
```

In the previous example, the `<secure-properties:encrypt>` tag uses the `AES` algorithm with `CBC`
mode and `random IV`.

**Secure Configuration Properties with AES-GCM**

```xml
<secure-properties:config key="${runtime.property}"
  file="file1.properties" name="test">
    <secure-properties:encrypt algorithm="AES" mode="GCM" useRandomIVs="true"/>
</secure-properties:config>
```

Since version 1.4.0 of the Secure Configuration Properties module, GCM mode is supported only with
the `AES` algorithm and random IVs. It provides authenticated encryption that detects modifications
to encrypted values and rejects altered ciphertext during decryption. The extension automatically
generates a fresh nonce for each encryption operation.

> [!NOTE] The `key`, `algorithm`, `mode` and `useRandomIVs` values set in
> `<secure-properties:config>` must match the values used to encrypt the properties files.

### Configure the File with the Extension Module in Studio

If you are developing applications using Anypoint Studio, you can also create secure configuration
properties using the module by adding it as a dependency in your Mule app.

#### Install the Extension Module

1.  Open your Mule project in Anypoint Studio.

2.  Go to the Mule Palette section.

3.  Click **Search in Exchange**.

4.  In the Add Module to Project window, search for **Mule Secure Configuration Property Extension**
    in the **Type a search term to look up in Exchange** box.

5.  Select the module name in the list.

6.  Click **Add** and then **Finish**.

#### Add and Configure Secure Configuration Properties to your App

1.  Go to your Mule app configuration file.

2.  Select **Global Elements** tab.

3.  Click **Create**.

4.  Select **Secure Properties Config**.

5.  Configure the global element with a **File** location, **Key**, **Algorithm**, **Mode**, **Use
    random IV**, **File level encryption**, and **Encoding**.

6.  Click **OK**.

![Configuration panel for secure properties](/mulesoft/current/en-us/mule-runtime/latest/_images/mruntime-secure-config-properties-studio.png)

> [!NOTE] The `key`, `algorithm`, `mode` and `use random IV` values set in the Secure Configuration
> Properties module must match the values used to encrypt the properties files.

#### Verify Secure Configuration Properties at Development Time

When you are developing applications in Studio, you can verify that secure configurations properties
for a connector are set up correctly by testing the connector connection. The following example
shows a Salesforce connector configuration with its secure properties (username, password, and
token) encrypted in a `.yaml` file:

![Configuration panel for a Salesforce connection](/mulesoft/current/en-us/mule-runtime/latest/_images/mruntime-secure-config-properties-studio2.png)

Add the `secure::` prefix before the property name definition, to enable access to all values inside
a secure properties file, even if the values aren’t encrypted.

You can click **Test Connection** to verify that the connection is functioning as expected and
assure that the secure properties are read successfully.

## File-Level Encryption

Since version 1.1.0 of the Secure Configuration Properties module, you can encrypt an entire file
rather than only individual properties values. You can encrypt a file both in XML or Anypoint
Studio:

In your XML flow, add the `fileLevelEncryption` attribute and set it to `true`:

```xml
<secure-properties:config key="${runtime.property}" file="file1.yaml" fileLevelEncryption="true" name="test">
    <secure-properties:encrypt algorithm="AES" mode="CBC"/>
</secure-properties:config>
```

In Studio, in Secure Configuration Properties window, select **True** for the **File level
encryption**:

![Secure properties configuration with AES encryption and CBC mode settings](/mulesoft/current/en-us/mule-runtime/latest/_images/mruntime-secure-config-properties-studio3.png)

## Secure Configuration Properties Use Cases

Review the following uses cases about secure configuration properties, where you can learn how a
flow uses encrypted and nonencrypted values, set secure configuration properties files dynamically,
and how you can work using more than one configuration file.

### Encrypted and Nonencrypted Values

The following example shows how a flow uses the encrypted `encrypted.value1` value to set the
payload. At runtime, the decryption algorithm stores the decrypted value of `encrypted.value1` into
memory.

```xml
<flow name="main">
    <set-payload value="${secure::encrypted.value1}"/>
</flow>
```

The following example shows how a flow uses a nonencrypted value from the same secure properties
file:

```xml
<flow name="mainNonEncrypted">
    <set-payload value="${secure::testPropertyA}"/>
</flow>
```

### Set Secure Configuration Properties File Dynamically

A common configuration use case is to set the file to depend on a property (for example, `env`) to
determine which file to use.  
For example, to use a `development-properties` file during the development stage (which could not be
encrypted) or a production file (with encrypted values).

**Secure Configuration Properties with Environment File Defined**

```xml
<secure-properties:config key="${runtime.property}" file="${env}-properties.yaml" name="test"/>
```

Using this method, the value of the property `env` determines which file to use to load the secure
configuration properties. You can set that `env` property using a `global property`, system
property, or environment property.

**Secure Global Configuration Properties with Environment File Defined**

```xml
<global-property name="env" value="dev"/>

<secure-properties:config key="${runtime.property}" file="${env}-properties.yaml" name="test"/>
```

Using this method, the default value for the `env` property is `"dev"`, which can still be
overridden with a system or environment property. Note that this is **required** for metadata
resolution in Anypoint Studio. If you don’t define default values for the properties that are passed
through the command line, you receive an error when you create the application model for all message
processors that depend on those properties.

### Work with More Than One Configuration File

You can define more than one secure configuration properties file to read properties from. To do so,
simply define a `<secure-properties:config />` tag for each file you want to load. Each secure
configuration properties file is independently configured with an encryption algorithm, cipher mode,
and encryption/decryption key. These settings don’t have to be the same among the files.  
The following example shows how to use more than one configuration file:

```xml
<secure-properties:config key="${runtime.property}" file="file1.yaml" name="test">
    <secure-properties:encrypt algorithm="AES" mode="CBC"/>
</secure-properties:config>

<secure-properties:config key="${runtime.property}" file="file2.yaml" name="otherConfig">
    <secure-properties:encrypt algorithm="AES" mode="CBC"/>
</secure-properties:config>
```

## Supported Configuration File Types

- Spring-formatted properties: `.properties`

- YAML: `.yaml`

## Supported Algorithms and Modes

### Supported Algorithms

- AES (default)

- Blowfish

- DES

- DESede

- RC2

- RCA

You can use the following algorithms only if you configure a
[Java Cryptography Extension (JCE) Provider](https://docs.oracle.com/cd/E19830-01/819-4712/ablsc/index.html)
that adds support for them:

- Camellia

- CAST5

- CAST6

- Noekeon

- Rijndael

- SEED

- Serpent

- Skipjack

- TEA

- Twofish

- XTEA

- RC5

- RC6

### Supported Modes

- CBC (default)

- CFB

- ECB

- GCM (AES only; requires random IVs)

- OFB

## Frequently Asked Questions

After you learn about, create, and use secure configuration properties files for a while, you might
have additional questions about troubleshooting and maximizing their use. Following are some common
questions and answers. Refer as well to the topics linked to in See Also.

**What if a property is defined in multiple files?**

In that case, the actual property’s value will be the one in which is first defined.

**Can I define a secure property that depends on a previously defined secure property?**

Yes. Just use the same syntax: `property=My dependent ${secure::dependent.property} value`.

Note that secure configuration properties can depend on other secure configuration properties, but
not on other Mule configuration properties.

## See Also

- [Configuring Properties](https://docs.mulesoft.com/mule-runtime/latest/configuring-properties)

- [Define and Secure Properties for a Mule Application in Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/int-create-secure-configs)
