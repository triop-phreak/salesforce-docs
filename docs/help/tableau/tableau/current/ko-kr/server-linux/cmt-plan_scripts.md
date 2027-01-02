---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf499a1313ff9f685d4b85178f99b8d49ebe628bdd116fe2530a3f59084d604f
title: "마이그레이션 계획: 마이그레이션 스크립트"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cmt-plan_scripts.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cmt-plan_scripts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05bd7e64e4c4994100101e888c65295249ffc5f144802b612d76855606e3a766
description: Add pre- and post-migration scripts to a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 마이그레이션 계획: 마이그레이션 스크립트

Tableau Content Migration Tool에서 마이그레이션 계획 작성의 다음 단계는 마이그레이션 전 또는 배포 후에 계획과 함께 실행할 스크립트를 만드는 것입니다.

## 1단계: 마이그레이션 전

화면의 Run Pre Migration 섹션은 마이그레이션 전에 실행할 스크립트에 대한 전용 섹션입니다.

![마이그레이션 전 스크립트를 사용하도록 설정하는 옵션입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-script-pre.png)

각 필드에는 커서를 마우스오버하여 정보를 얻을 수 있는 도움말 아이콘이 있습니다. 마이그레이션 전 스크립트를 시작하려면 Enable을 선택합니다. 그러면 아래의 필드가 활성화됩니다.

#### Working Directory

스크립트에 대한 작업 디렉터리입니다. 기본 디렉터리는 마이그레이션 계획과 동일한 폴더입니다. 다른 폴더를 선택하려면 찾아보기 단추를 클릭합니다. Reset 단추는 현재 마이그레이션 계획 폴더를 작업 디렉터리로 복원합니다.

#### Run

이 드롭다운을 사용하여 사용자 지정 스크립트를 실행할지 매개 변수가 포함된 실행 파일을 실행할지를 선택할 수 있습니다.

#### Command Executable

Executable with Parameters를 Run 메뉴에서 선택한 경우 이 필드가 표시됩니다. 마이그레이션 전에 실행할 명령 실행 파일의 파일 경로입니다. 직접 입력하거나 찾아보기 단추를 사용하여 실행 파일을 찾을 수 있습니다. 필수 필드입니다.

#### Command Parameters

Run(실행) 드롭다운 메뉴에서 Executable with Parameters를 선택한 경우 이 필드가 표시됩니다. 여기에 명령 실행 파일에서 사용할 명령줄 매개 변수를 입력합니다.

#### 스크립트

Run(실행) 메뉴에서 Custom script를 선택한 경우 여기에 마이그레이션 전 스크립트를 입력합니다. 스크립트는 \*.cmd 파일로 실행됩니다. 필수 필드입니다.

## 2단계: 마이그레이션 후

화면의 Run Post Migration 절반은 마이그레이션 후에 실행할 스크립트에 대한 전용 섹션입니다.

![실행 파일과 매개 변수 필드를 사용하여 마이그레이션 후 스크립트를 구성하기 위한 인터페이스입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-plan-script-post.png)

각 필드에는 커서를 마우스오버하여 정보를 얻을 수 있는 도움말 아이콘이 있습니다. 마이그레이션 후 스크립트를 시작하려면 Enable을 선택합니다. 그러면 아래의 필드가 활성화됩니다.

#### Working Directory

스크립트에 대한 작업 디렉터리입니다. 기본 디렉터리는 마이그레이션 계획과 동일한 폴더입니다. 다른 폴더를 선택하려면 찾아보기 단추를 클릭합니다. Reset 단추는 현재 마이그레이션 계획 폴더를 작업 디렉터리로 복원합니다.

#### Run

이 드롭다운을 사용하여 사용자 지정 스크립트를 실행할지 매개 변수가 포함된 실행 파일을 실행할지를 선택할 수 있습니다.

#### Command Executable

Executable with Parameters를 Run 메뉴에서 선택한 경우 이 필드가 표시됩니다. 마이그레이션 전에 실행할 명령 실행 파일의 파일 경로입니다. 직접 입력하거나 찾아보기 단추를 사용하여 실행 파일을 찾을 수 있습니다. 필수 필드입니다.

#### 명령 매개 변수

Executable with Parameters를 Run 메뉴에서 선택한 경우 이 필드가 표시됩니다. 여기에 명령 실행 파일에서 사용할 명령줄 매개 변수를 입력합니다.

#### 스크립트

Run 메뉴에서 Custom script를 선택한 경우 여기에 마이그레이션 후 스크립트를 입력합니다. 스크립트는 \*.cmd 파일로 실행됩니다. 필수 필드입니다.

## 3단계: 다음 단계로 계속

준비가 되면 Next를 클릭합니다.

![다음 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/cmt-icon-next.png)

## 이 작업을 수행할 수 있는 사용자

Explorer 이상의 역할이 있는 Tableau 사이트 사용자. 콘텐츠를 마이그레이션하려면 통합 문서 및 원본 사이트에 대한 **보기** 및 **복사본 다운로드/저장** 기능과 대상 사이트의 대상 프로젝트에 대한 **보기** 및 **게시** 기능이 있어야 합니다. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm)을 참조하십시오.