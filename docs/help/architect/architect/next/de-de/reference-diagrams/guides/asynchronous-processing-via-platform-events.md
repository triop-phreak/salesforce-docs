---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 48e3d4018490c1cecc3ca5967b9178b278f5de280810c09ac171027b07d16a42
title: Asynchrone Verarbeitung über Plattformereignisse
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/reference-diagrams/guides/asynchronous-processing-via-platform-events.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/asynchronous-processing-via-platform-events.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: c3d3db1ce9526a3f7e88ab16879fc4fb57dd42e4fb014d275599cdb17673d76e
products:
  - Referenzdiagramme
  - Architect Site Content Repo
---
# Asynchrone Verarbeitung über Plattformereignisse

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp" alt="Asynchrone Verarbeitung über Plattformereignisse: Zeigt, wie die asynchrone Verarbeitung mit Plattformereignissen funktioniert. Die im Bus veröffentlichten Ereignisse werden nach dem Commit in der Reihenfolge über die Veröffentlichung zugestellt und dann in einem separaten synchronen Kontext per Massenvorgang durch einen Flow verarbeitet.">

## Beschreibung

Das Diagramm veranschaulicht einen Interaktionsprozess-Flow für die asynchrone Verarbeitung mithilfe von Plattformereignissen und zeigt, wie Ereignisse im Rahmen eines breiteren Architekturmusters im Ereignis-Bus veröffentlicht werden. Dieses Muster wurde für Szenarien entwickelt, in denen ein Prozess nachgelagerte Arbeit auslösen muss, ohne die Haupttransaktion zu blockieren, wodurch Salesforce die komplizierte Arbeit asynchron erledigen kann.

## Herunterladbare Links:

- [Lucid](https://lucid.app/lucidchart/editNew/73e12d46-2c45-4d7c-bcf4-a2ca7596ed4c)
- [Bild](https://architect.salesforce.com/ns-assets/reference-architectures/asynchronous-processing-via-platform-events.webp)
