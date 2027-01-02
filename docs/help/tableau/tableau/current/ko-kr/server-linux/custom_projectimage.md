---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fa1f1499dfe93ef2d498f3a891a635e7bae70b7fccd5c33c09af5fd563a6023
title: 프로젝트 이미지 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/custom_projectimage.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/custom_projectimage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ea5de91588c5399da12545a05370b3e5c00bda4ad56fdcba22764db54b2b5f0
description: Add a project image thumbnail to help users find projects on Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 프로젝트 이미지 추가

Tableau Server에서 관리하는 프로젝트를 쉽게 구분하고 사용자가 프로젝트를 찾기 쉽게 하려면 축소판으로 나타나는 이미지를 추가할 수 있습니다. 이미지는 다음 요구 사항을 충족해야 합니다.

- HTTPS 프로토콜을 사용하여 이미지에 액세스할 수 있어야 합니다. 공유 네트워크 디렉터리 및 관련 프로토콜(UNC, SMB, AFP, NFS 등)은 지원되지 않습니다. 프로젝트 이미지에 대한 HTTP 프로토콜은 Google Chrome에서 지원되지 않습니다.
- 프로젝트에 액세스하는 모든 사용자는 대상 이미지에 대해 “읽기 전용” 이상의 사용 권한을 가지고 있어야 합니다.
- 이미지는 공통 인터넷 형식인 jpg, png 또는 gif여야 합니다.

![IT, 개발, 고객 솔루션 및 통계로 분류된 프로젝트를 보여주는 사용자 지정 탐색 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/custom_projectimage.png)

## 프로젝트 이미지 설정

1. Tableau Server의 사이트에 로그인합니다. 액세스 권한이 있는 최상위 프로젝트 목록에서 업데이트할 프로젝트를 선택하거나 프로젝트로 이동합니다. 이 예제에서는 통계 프로젝트 폴더에 이미지를 추가합니다.
    
    하위 프로젝트를 찾는 위치를 모를 경우 탐색 드롭다운 목록을 사용하여 모든 프로젝트를 선택합니다.
2. 세부 정보 아이콘(i)을 클릭하여 프로젝트 세부 정보 대화 상자를 연 후 편집을 클릭합니다.
    
    ![소유자, 만든 날짜, 프로젝트 편집, 소유자 변경, 삭제 옵션을 보여주는 프로젝트 세부 정보 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/custom_projectimage_2.png)
3. 선택적으로 정보 필드에 프로젝트에 대한 설명을 입력할 수 있습니다. 예를 들어 "Global and US statistics(글로벌 및 미국 통계)"를 입력할 수 있습니다. 프로젝트 설명 끝에서 다음 구문을 사용하여 이미지의 URL을 추가합니다.
    
    `!http://www.example.com/image.png!`
    
    ![프로젝트 세부 정보 및 편집 옵션과 함께 글로벌 및 미국 통계를 보여주는 프로젝트 세부 정보 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/custom_projectimage_3.png)
    
    서식 지정 힌트 표시를 선택하여 설명 텍스트의 서식을 지정하는 방법을 확인합니다.
    
    **참고:** 프로젝트 설명에 포함된 이미지는 크기를 조정하거나 위치를 변경할 수 없습니다. 권장 크기는 (300 x 184 픽셀)입니다. 300 x 184 픽셀이 아닌 이미지는 축소판의 너비에 맞게 늘어나거나, 줄어들거나, 잘릴 수 있습니다. 또한 프로젝트 설명 끝에 추가해야 하며 **!**(느낌표)로 묶어야 합니다. 그렇지 않으면 축소판으로 표시되지 않습니다.
4. 저장을 클릭합니다.
    
    ![IT, 개발, 고객 솔루션 및 통계로 분류된 프로젝트를 보여주는 사용자 지정 탐색 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/custom_projectimage_4.png)