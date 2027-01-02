---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ed21b8b797ef6b4978e22c5faad61db834a3a0316dc0904d8dfc6721627a2be
title: Tableau 업그레이드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3399455d8445c0c5bcd8ae684dd5268ffe27e529534a7a10997129fb33b641a1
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

1. _시작_을 클릭하고 검색 상자를 클릭한 후 `services.msc`를 입력하고 ENTER 키를 누릅니다.
2. Tableau Resource Monitoring Tool 에이전트 서비스를 찾아 마우스 오른쪽 단추로 클릭합니다.
3. 상황에 맞는 메뉴에서 _중지_를 클릭합니다.

## Tableau 업그레이드

Tableau Server 업그레이드에 대한 일반적인 프로세스를 수행합니다. 이 프로세스는 [Tableau Server 설명서](https://help.tableau.com/current/server/ko-kr/upgrade.htm)에 나와 있습니다.

## Resource Monitoring Tool에서 Tableau 버전 업데이트

1. Resource Monitoring Tool 웹 인터페이스에 로그인합니다.
2. 다음으로 이동합니다. _Admin_ | _Environments_
3. 업그레이드한 환경을 편집합니다.
4. _Tableau Version_(Tableau 버전)을 일치하도록 수정합니다.

## 에이전트 다시 시작

업그레이드가 완료되면 Resource Monitoring Tool 에이전트를 다시 시작할 수 있습니다. Tableau Server 클러스터의 각 컴퓨터에서 다음 단계를 수행하십시오.

1. _시작_을 클릭하고 검색 상자를 클릭한 후 `services.msc`를 입력하고 ENTER 키를 누릅니다.
2. Tableau Resource Monitoring Tool 에이전트 서비스를 찾아 마우스 오른쪽 단추로 클릭합니다.
3. 상황에 맞는 메뉴에서 _시작_을 클릭합니다.

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool를 업그레이드하려면 다음이 모두 필요합니다.

- Resource Monitoring Tool를 설치하는 컴퓨터에 대한 관리자 사용 권한
- Tableau Server 관리자 사이트 역할
- Resource Monitoring Tool 관리자 계정