---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 876115480da57279bb7b9764ed38f54a5d6d119954ead8d26e40309a314815f8
title: Anspruchsprüfung
collection: architect
version: current
locale: de-de
portal_url: https://docs.salesforce.com/architect/current/de-de/reference-diagrams/guides/claim-check.md
canonical_url: https://architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/claim-check.html
source_site: architect.salesforce.com
content_type: documentation
content_hash: da9963a7206657a529ef58f4c6c79c89bdeea7e48c12893d4d6b1af7105640d1
products:
  - Referenzdiagramme
  - Architect Site Content Repo
---
# Anspruchsprüfung

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp" alt="Anspruchsprüfung: Zeigt an, dass ein Ereignis veröffentlicht wird, wenn ein Datensatz geändert wird. Der Nachrichtentext des Ereignisses wird in einem separaten Datenspeicher gespeichert, während die Kopfzeile, die eine Anspruchsprüfung enthält, an einen Abonnenten weitergegeben wird. Der Abonnent verwendet dann die Anspruchsprüfung, um den Nachrichtentext abzurufen, wenn er bereit ist, die Informationen bei Bedarf zu verarbeiten.">

## Beschreibung

In diesem Diagramm wird das Muster der Anspruchsprüfung angezeigt. Dieses Muster wird veröffentlicht und in einem Ereignis-Bus ereignet, wenn ein Datensatz geändert wird. Der Nachrichtentext des Ereignisses wird in einem separaten Datenspeicher gespeichert, während die Kopfzeile, die eine Anspruchsprüfung enthält, an einen Abonnenten weitergegeben wird. Der Abonnent verwendet dann die Anspruchsprüfung, um den Nachrichtentext abzurufen, wenn er zur Verarbeitung der Informationen bereit ist.

## Herunterladbare Links

- [Lucid](https://lucid.app/lucidchart/editNewOrRegister/0699a470-11ca-4291-88d6-a6399142a1ca)
- [Bild](https://architect.salesforce.com/ns-assets/reference-architectures/claim-check.webp)
