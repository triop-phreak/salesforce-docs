---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebda43656d27a3e69f92ce3ca39f278aa366c325f77a6fac000e5bf310c1425b
title: Content Migration Tool 명령줄 인터페이스 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cmt-command_line.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cmt-command_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa31ee67ccd1799f427d31fe9bd88a4873e536222114d0f489745a67910f9979
description: Reference for the Content Migration Tool tabcmt.cmd command-line interface for migrate, license, and update.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Content Migration Tool 명령줄 인터페이스 사용

Tableau Content Migration Tool의 설치 폴더에는 명령줄 인터페이스인 `tabcmt.cmd`가 있습니다. 기본 설치 폴더는 `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool`(32비트 Windows) 또는 `%PROGRAMFILES(x86)%\Tableau\Tableau Content Migration Tool`(64비트 Windows)입니다.

**참고:** `tabcmt.cmd` 유틸리티는 Content Migration Tool 콘솔 실행기인 `tabcmt-runner.exe`와 다른 것입니다. 콘솔 실행기는 명령줄에서 마이그레이션을 실행하는 데 사용되는 별도의 명령줄 유틸리티입니다. Content Migration Tool 콘솔 실행기에 대한 자세한 내용은 [Tableau Content Migration Tool 콘솔 실행기 사용](https://help.tableau.com/current/server-linux/ko-kr/cmt-deployment_console_runner.htm)을 참조하십시오.

다음은 `tabcmt` 명령줄에서 사용할 수 있는 명령입니다.

- [migrate](#migrate)
- [help](#help)
- [update](#update)
- [version](#version)

## migrate

마이그레이션 계획 파일을 GUI의 마이그레이션 단계로 엽니다.

tabcmt migrate <plan file>

## help

명령줄 인터페이스와 사용 가능한 명령에 대한 일반적인 도움말을 표시합니다.

### 예

사용 가능한 모든 명령을 표시합니다.

tabcmt help

특정 명령에 대한 도움말 및 사용 정보를 표시합니다.

tabcmt help <command>

## license

2022년 7월부터 사용 중단되었습니다.

이 명령은 레거시 라이선스에만 적용할 수 있습니다. 현재 사용자의 응용 프로그램 라이선스를 관리합니다.

### 예

현재 라이선스 정보를 표시합니다.

tabcmt license

현재 라이선스를 제거/비활성화합니다.

edt license remove

일련 키 또는 오프라인 라이선스 키를 설정/활성화합니다.

tabcmt license <key>

라이선스 파일 사용을 설정/활성화합니다.

tabcmt license <file path> \[--passphrase=<password>\]

## update

응용 프로그램 업데이트에 대한 옵션을 관리합니다.

### 예

현재 업데이트 설정을 표시합니다.

tabcmt update

자동 업데이트 알림을 사용하거나 사용하지 않도록 설정합니다.

tabcmt update --disabled=<true|false>

업데이트를 검색하고 다운로드할 URL을 설정합니다.

tabcmt update --url=<url>

베타 업데이트 표시를 사용하거나 사용하지 않도록 설정합니다. false로 설정하면 안정된 릴리스 업데이트만 표시됩니다.

tabcmt update --beta=<true|false>

## version

현재 응용 프로그램 버전 정보를 표시합니다.

tabcmt version

## 이 작업을 수행할 수 있는 사용자

명령줄 인터페이스를 사용하려면 다음이 모두 필요합니다.

- Content Migration Tool 컴퓨터에 대한 관리자 사용 권한
- Explorer 이상의 역할이 있는 Tableau 사이트 사용자 계정
- 원본 사이트에 대한 통합 문서 보기 및 다운로드/복사본 저장 사용 권한
- 대상 사이트에 대한 게시 권한