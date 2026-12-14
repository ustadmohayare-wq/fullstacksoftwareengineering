import { Injectable, NotFoundException } from '@nestjs/common';
import { Community } from './community.type';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [
    { id: '1', name: 'Dadaab Developers', description: 'Learning to code together in Dadaab', type: 'public', createdAt: new Date() },
    { id: '2', name: 'Dagahaley Community', description: 'Neighbours helping each other', type: 'public', createdAt: new Date() },
  ];

  findAll(search?: string): Community[] {
    if (!search) return this.communities;
    return this.communities.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  findOne(id: string): Community {
    const found = this.communities.find((c) => c.id === id);
    if (!found) throw new NotFoundException('Community not found');
    return found;
  }

  create(data: { name: string; description: string; type: string }): Community {
    const newCommunity: Community = {
      id: (this.communities.length + 1).toString(),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };
    this.communities.push(newCommunity);
    return newCommunity;
  }
}
