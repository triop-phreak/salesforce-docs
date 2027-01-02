---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa9f290e0bc01fad328851f2d16bfd68de6eed8bff9b4173032defe57f8e49a2
title: Tableau 업그레이드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e475e13790d1a27ed249a591364b3caa45646c7cd854fa245babaf678e417bc6
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 업그레이드

Tableau Resource Monitoring Tool로 모니터링되는 Tableau Server를 업그레이드하는 경우 몇 가지 추가 단계를 수행해야 합니다.

## Resource Monitoring Tool가 새로운 Tableau 버전을 지원하는지 확인

Tableau를 업그레이드하기 전에 설치된 Resource Monitoring Tool 버전이 업그레이드하려는 Tableau 버전을 지원하는지 확인해야 합니다.

가장 빠르게 확인하는 방법은 Resource Monitoring Tool 웹 인터페이스에 로그인하고 _Admin_ | _Environments_ 화면으로 이동하는 것입니다. 업그레이드할 환경을 편집하고 _Tableau Version_(Tableau 버전) 드롭다운에서 업그레이드하려는 대상 버전을 확인합니다.

## 에이전트 중지

Tableau Server를 업그레이드하는 동안 Resource Monitoring Tool 에이전트를 중지해야 합니다. Tableau Server 클러스터의 각 컴퓨터에서 다음 단계를 수행하십시오.

`tabrmt-master` 사용자로 다음 명령을 실행합니다.

`sudo su --login tabrmt-master`

`rmtadmin stop --agent`

## Tableau 업그레이드

Tableau Server 업그레이드에 대한 일반적인 프로세스를 수행합니다. 이 프로세스는 [Tableau Server 설명서](https://help.tableau.com/current/server/ko-kr/upgrade.htm)에 나와 있습니다.

## Resource Monitoring Tool에서 Tableau 버전 업데이트

1. Resource Monitoring Tool 웹 인터페이스에 로그인합니다.
2. 다음으로 이동합니다. _Admin_ | _Environments_
3. 업그레이드한 환경을 편집합니다.
4. _Tableau Version_(Tableau 버전)을 일치하도록 수정합니다.

## 에이전트 다시 시작

업그레이드가 완료되면 Resource Monitoring Tool 에이전트를 다시 시작할 수 있습니다. Tableau Server 클러스터의 각 컴퓨터에서 다음 단계를 수행하십시오.

`tabrmt-master` 사용자로 다음 명령을 실행합니다.

`sudo su --login tabrmt-master`

`rmtadmin restart --agent`

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool를 업그레이드하려면 다음이 모두 필요합니다.

- Resource Monitoring Tool를 설치하려는 컴퓨터의 사용자에 대한 전체 sudo 액세스 권한
- Tableau Server 관리자 사이트 역할
- Resource Monitoring Tool 관리자 계정