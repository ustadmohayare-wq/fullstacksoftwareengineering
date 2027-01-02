# Design Document - Communities Platform

## 1. User Stories
1. As a user, I want to create a community so I can gather people with the same interest.
2. As a user, I want to see a list of all communities so I can find one to join.
3. As a user, I want to search communities by name so I can find a specific community quickly.
4. As a user, I want to view one community by its id so I can see its details.
5. As a user, I want to join a community so I can become a member.
6. As a community admin, I want to create posts in my community so members can read news.
7. As a member, I want to comment on a post so I can share my opinion.

## 2. Roles
### Platform Level
- Platform Admin: Manages all users and all communities. Can delete any community.
- User: Normal registered user. Can create and join communities.

### Community Level
- Community Admin / Owner: Created the community. Can manage members and posts in that community.
- Member: Joined the community. Can view posts and comment.

## 3. Entities
### 1. User
- id: string
- name: string
- email: string
- password: string
- createdAt: Date

### 2. Community
- id: string
- name: string
- description: string
- type: string (public / private)
- createdAt: Date

### 3. Membership
- id: string
- userId: string
- communityId: string
- role: string (admin / member)
- createdAt: Date

### 4. Post
- id: string
- communityId: string
- authorId: string
- title: string
- content: string
- createdAt: Date

### 5. Comment
- id: string
- postId: string
- authorId: string
- content: string
- createdAt: Date

## 4. API
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/communities | List all communities, optional ?search= |
| GET | /api/communities/:id | Get one community, 404 if missing |
| POST | /api/communities | Create a new community |
| GET | /api/communities/:id/posts | List posts of a community |
| POST | /api/communities/:id/join | Join a community |
