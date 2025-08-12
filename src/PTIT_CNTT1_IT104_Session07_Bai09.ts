export {};

class Comment {
  public id: number;
  public userId: number;
  public content: string;
  public replies: Comment[];

  constructor(id: number, userId: number, content: string) {
    this.id = id;
    this.userId = userId;
    this.content = content;
    this.replies = [];
  }

  addReply(reply: Comment): void {
    this.replies.push(reply);
  }
}

class Post {
  public id: number;
  public likes: number[];
  public comments: Comment[];
  public userId: number;
  public content: string;

  constructor(id: number, userId: number, content: string) {
    this.id = id;
    this.userId = userId;
    this.content = content;
    this.likes = [];
    this.comments = [];
  }

  addLike(userId: number): boolean {
    if (!this.likes.some(id => id === userId)) {
      this.likes.push(userId);
      return true;
    }
    return false;
  }

  addComment(comment: Comment): void {
    this.comments.push(comment);
  }
}

class User {
  public id: number;
  public posts: Post[];
  public followers: User[]; // theo đề: mảng những người mình đang theo dõi

  constructor(id: number) {
    this.id = id;
    this.posts = [];
    this.followers = [];
  }

  createPost(content: string): Post {
    const newPost = new Post(this.posts.length + 1, this.id, content);
    this.posts.push(newPost);
    return newPost;
  }

  comment(postId: number, commentContent: string, targetUser: User): Comment | null {
    const post = targetUser.posts.find(p => p.id === postId);
    if (!post) return null;
    const newComment = new Comment(post.comments.length + 1, this.id, commentContent);
    post.addComment(newComment);
    return newComment;
  }

  follow(user: User): boolean {
    if (user.id === this.id) return false;
    if (!this.followers.some(u => u.id === user.id)) {
      this.followers.push(user);
      return true;
    }
    return false;
  }

  likePost(postId: number, targetUser: User): boolean {
    const post = targetUser.posts.find(p => p.id === postId);
    return post ? post.addLike(this.id) : false;
  }

  viewFeed(): Post[] {
    const feed: Post[] = this.followers.reduce<Post[]>(
      (acc, u) => acc.concat(u.posts),
      []
    );
    console.log(`Bảng tin của User ${this.id}:`);
    feed.forEach(p => {
      console.log(`User ${p.userId} đăng: ${p.content} | Likes: ${p.likes.length}`);
    });
    return feed;
  }
}

const user1 = new User(1);
const user2 = new User(2);
const user3 = new User(3);

user1.createPost("Xin chào mọi người!");
user2.createPost("Hôm nay trời đẹp quá!");
user3.createPost("TypeScript rất thú vị!");

user1.follow(user2);
user1.follow(user3);

user1.likePost(1, user2);
user1.comment(1, "Đồng ý!", user2);

user1.viewFeed();
