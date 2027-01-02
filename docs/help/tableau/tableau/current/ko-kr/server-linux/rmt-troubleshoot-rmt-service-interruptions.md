---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2c0548ab9608b2fb5f162f7f95c65da29cd1c0276b7176532a7d83725150699
title: RMT 서버 서비스 중단 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 328d3c0a52d79c135136b3dd3f28ca16b166f06b51fa4043942532e2ef92a8e8
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# RMT 서버 서비스 중단 문제 해결

RMT 서버의 주기적인 중지로 인한 서비스 중단을 경험할 수 있습니다. 이 문제의 원인은 대부분의 경우 Resource Monitoring Tool이 내부 IT 정책을 따르지 않는 서비스 계정으로 구성되었기 때문일 수 있습니다. 많은 IT 부서가 표준을 위반한 것으로 간주되는 계정의 권한을 취소하는 자동화 도구를 사용하는데, 이것이 서비스 중단의 원인입니다.

**임시 해결책:** `rmtadmin start -master`를 실행하여 RMT 서버를 다시 시작합니다.

**장기적 해결책:** 내부 거버넌스 정책을 준수하는 계정으로 실행되도록 Resource Monitoring Tool을 구성하거나(권장) IT 부서와 협력하여 정책에서 예외를 받으십시오.

## 이 작업을 수행할 수 있는 사용자

구성 및 데이터베이스를 변경할 수 있으려면 컴퓨터의 관리자이자 Resource Monitoring Tool 관리자여야 합니다.