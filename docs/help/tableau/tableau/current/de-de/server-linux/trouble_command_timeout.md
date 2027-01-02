---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08284b7c1f8bd42cefb9cc0a42cb76a718a52a92cd4c8ef764e8eda1898c26e3
title: Zeitüberschreitung beim Tableau Services Manager (TSM)-Befehl
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c50d5a44118138e9f78a5c912eafbdbfb54aff800d06e1cf3367d50ed17216c
description: Understand TSM command timeouts caused by repository failover.
---
[Zum Hauptinhalt springen](#main-content)

# Zeitüberschreitung beim Tableau Services Manager (TSM)-Befehl

Wenn Tableau Server mit zwei Instanzen des Repositorys konfiguriert ist und ein Failover des Sicherungsrepositorys auftritt, versucht TSM, das Originalrepository neu zu starten, sodass es als Sicherung verfügbar ist. Sollte dies aus irgendeinem Grund nicht möglich sein, können nachfolgende TSM-Befehle aufgrund einer Zeitüberschreitung fehlschlagen, während sie darauf warten, dass das Original-Repository wiederhergestellt wird.

Folgende Befehle können davon betroffen sein:

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

Wenn diese Befehle fehlschlagen und Sie ein Repository haben, das nicht wiederhergestellt wird, entfernen Sie das Repository aus der Servertopologie, wenden Sie ausstehende Änderungen an, und fügen Sie es neu hinzu.