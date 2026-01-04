import type { Section } from './types';

// SDE2 System Design, LLD, Concurrency, CS Fundamentals, Behavioral

export const sde2SystemSections: Section[] = [
    {
        id: '2.1',
        name: 'System Design Fundamentals',
        groups: [
            {
                id: '2.1.1',
                name: 'Requirements & Estimation',
                tasks: [
                    { id: 'sd-func-nonfunc', name: 'Functional vs Non-functional requirements', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 1', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-boe', name: 'Back-of-envelope calculations', resources: [{ type: 'bytebytego', title: 'Back of Envelope', url: 'https://blog.bytebytego.com/p/back-of-the-envelope-estimation', source: 'ByteByteGo' }] },
                    { id: 'sd-qps', name: 'QPS estimation', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 2', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-storage', name: 'Storage estimation', resources: [{ type: 'bytebytego', title: 'Storage Estimation', url: 'https://blog.bytebytego.com/p/back-of-the-envelope-estimation', source: 'ByteByteGo' }] },
                    { id: 'sd-bandwidth', name: 'Bandwidth estimation', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 2', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-read-write', name: 'Read vs Write heavy systems', resources: [{ type: 'ddia', title: 'DDIA Ch 1 - Thinking About Data', url: 'https://dataintensive.net/', source: 'DDIA' }] }
                ]
            },
            {
                id: '2.1.2',
                name: 'Scalability Concepts',
                tasks: [
                    { id: 'sd-vertical-horizontal', name: 'Vertical vs Horizontal scaling', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 1', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-stateless', name: 'Stateless vs Stateful services', resources: [{ type: 'bytebytego', title: 'Stateless Architecture', url: 'https://blog.bytebytego.com/', source: 'ByteByteGo' }] },
                    { id: 'sd-cap', name: 'CAP theorem understanding', resources: [{ type: 'ddia', title: 'DDIA Ch 9 - CAP', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'sd-consistency', name: 'Consistency models (strong, eventual)', resources: [{ type: 'ddia', title: 'DDIA Ch 5 - Replication', url: 'https://dataintensive.net/', source: 'DDIA' }, { type: 'book', title: 'Alex Xu Vol 1 - Ch 6 Key-Value Store', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] }
                ]
            }
        ]
    },
    {
        id: '2.2',
        name: 'Core System Components',
        groups: [
            {
                id: '2.2.1',
                name: 'Load Balancing',
                tasks: [
                    { id: 'lb-round-robin', name: 'Round Robin (simple, weighted)', resources: [{ type: 'bytebytego', title: 'Load Balancing Algorithms', url: 'https://blog.bytebytego.com/p/load-balancing-algorithms', source: 'ByteByteGo' }] },
                    { id: 'lb-least-conn', name: 'Least Connections', resources: [{ type: 'article', title: 'LB Algorithms', url: 'https://www.nginx.com/resources/glossary/load-balancing/', source: 'NGINX' }] },
                    { id: 'lb-ip-hash', name: 'IP Hash', resources: [{ type: 'article', title: 'IP Hash LB', url: 'https://www.nginx.com/resources/glossary/load-balancing/', source: 'NGINX' }, { type: 'bytebytego', title: 'IP Hash', url: 'https://blog.bytebytego.com/', source: 'ByteByteGo' }] },
                    { id: 'lb-consistent-hash', name: 'Consistent Hashing', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 5', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }, { type: 'ddia', title: 'DDIA Ch 6 - Partitioning', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'lb-l4-l7', name: 'Layer 4 (Transport) vs Layer 7 (Application)', resources: [{ type: 'article', title: 'L4 vs L7 LB', url: 'https://www.nginx.com/resources/glossary/layer-4-load-balancing/', source: 'NGINX' }] },
                    { id: 'lb-hw-sw', name: 'Hardware vs Software load balancers', resources: [{ type: 'bytebytego', title: 'Load Balancers', url: 'https://blog.bytebytego.com/', source: 'ByteByteGo' }] },
                    { id: 'lb-health-checks', name: 'Health checks and failover', resources: [{ type: 'article', title: 'Health Checks', url: 'https://www.nginx.com/resources/glossary/health-checks/', source: 'NGINX' }] }
                ]
            },
            {
                id: '2.2.2',
                name: 'Caching',
                tasks: [
                    { id: 'cache-aside', name: 'Cache-Aside (Lazy Loading)', resources: [{ type: 'ddia', title: 'DDIA Ch 11', url: 'https://dataintensive.net/', source: 'DDIA' }, { type: 'bytebytego', title: 'Caching Strategies', url: 'https://blog.bytebytego.com/', source: 'ByteByteGo' }] },
                    { id: 'cache-write-through', name: 'Write-Through', resources: [{ type: 'article', title: 'Caching Patterns', url: 'https://www.geeksforgeeks.org/caching-strategies/', source: 'GeeksForGeeks' }] },
                    { id: 'cache-write-back', name: 'Write-Back (Write-Behind)', resources: [{ type: 'bytebytego', title: 'Write Behind', url: 'https://blog.bytebytego.com/', source: 'ByteByteGo' }] },
                    { id: 'cache-read-through', name: 'Read-Through', resources: [{ type: 'article', title: 'Read Through', url: 'https://www.geeksforgeeks.org/caching-strategies/', source: 'GeeksForGeeks' }] },
                    { id: 'cache-lru', name: 'LRU (Least Recently Used)', resources: [{ type: 'leetcode', title: 'LRU Cache', url: 'https://leetcode.com/problems/lru-cache/', source: 'LeetCode' }, { type: 'youtube', title: 'LRU Cache', url: 'https://www.youtube.com/watch?v=7ABFKPK2hD4', source: 'NeetCode' }] },
                    { id: 'cache-lfu', name: 'LFU (Least Frequently Used)', resources: [{ type: 'leetcode', title: 'LFU Cache', url: 'https://leetcode.com/problems/lfu-cache/', source: 'LeetCode' }] },
                    { id: 'cache-fifo-ttl', name: 'FIFO, TTL-based expiration', resources: [{ type: 'article', title: 'Cache Eviction', url: 'https://www.geeksforgeeks.org/cache-eviction-policies-system-design/', source: 'GeeksForGeeks' }] },
                    { id: 'cache-client', name: 'Client-side caching', resources: [{ type: 'article', title: 'Browser Caching', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching', source: 'MDN' }] },
                    { id: 'cache-cdn', name: 'CDN for static content', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 1', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'cache-app', name: 'Application-level (Redis, Memcached)', resources: [{ type: 'bytebytego', title: 'Redis vs Memcached', url: 'https://blog.bytebytego.com/', source: 'ByteByteGo' }] },
                    { id: 'cache-db', name: 'Database query cache', resources: [{ type: 'ddia', title: 'DDIA - Caching', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'lc-146', name: 'LRU Cache', leetcodeNum: 146, difficulty: 'Medium', resources: [{ type: 'leetcode', title: 'LeetCode #146', url: 'https://leetcode.com/problems/lru-cache/', source: 'LeetCode' }, { type: 'youtube', title: 'NeetCode Solution', url: 'https://www.youtube.com/watch?v=7ABFKPK2hD4', source: 'NeetCode' }] },
                    { id: 'lc-460', name: 'LFU Cache', leetcodeNum: 460, difficulty: 'Hard', resources: [{ type: 'leetcode', title: 'LeetCode #460', url: 'https://leetcode.com/problems/lfu-cache/', source: 'LeetCode' }] }
                ]
            },
            {
                id: '2.2.3',
                name: 'Database Design',
                tasks: [
                    { id: 'db-sql-when', name: 'When to use relational databases', resources: [{ type: 'ddia', title: 'DDIA Ch 2 - Data Models', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-nosql-kv', name: 'NoSQL: Key-Value stores', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 6', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'db-nosql-doc', name: 'NoSQL: Document stores', resources: [{ type: 'ddia', title: 'DDIA Ch 2', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-nosql-col', name: 'NoSQL: Columnar stores', resources: [{ type: 'ddia', title: 'DDIA Ch 3 - Storage', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-nosql-graph', name: 'NoSQL: Graph databases', resources: [{ type: 'ddia', title: 'DDIA Ch 2', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-acid-base', name: 'ACID vs BASE properties', resources: [{ type: 'ddia', title: 'DDIA Ch 7 - Transactions', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-shard-horizontal', name: 'Sharding: Horizontal partitioning', resources: [{ type: 'ddia', title: 'DDIA Ch 6 - Partitioning', url: 'https://dataintensive.net/', source: 'DDIA' }, { type: 'book', title: 'Alex Xu Vol 1 - Ch 1', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'db-shard-key', name: 'Sharding: Shard key selection', resources: [{ type: 'ddia', title: 'DDIA Ch 6', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-shard-range-hash', name: 'Sharding: Range-based vs Hash-based', resources: [{ type: 'ddia', title: 'DDIA Ch 6', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-hotspot', name: 'Sharding: Hotspot prevention', resources: [{ type: 'ddia', title: 'DDIA Ch 6', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-repl-master-slave', name: 'Replication: Master-Slave', resources: [{ type: 'ddia', title: 'DDIA Ch 5 - Replication', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-repl-master-master', name: 'Replication: Master-Master', resources: [{ type: 'ddia', title: 'DDIA Ch 5', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-repl-sync-async', name: 'Replication: Sync vs Async', resources: [{ type: 'ddia', title: 'DDIA Ch 5', url: 'https://dataintensive.net/', source: 'DDIA' }] }
                ]
            },
            {
                id: '2.2.4',
                name: 'Message Queues & Async Processing',
                tasks: [
                    { id: 'mq-pubsub-p2p', name: 'Pub/Sub vs Point-to-Point', resources: [{ type: 'ddia', title: 'DDIA Ch 11 - Stream Processing', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'mq-ordering', name: 'Message ordering guarantees', resources: [{ type: 'ddia', title: 'DDIA Ch 11', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'mq-delivery', name: 'At-least-once vs At-most-once vs Exactly-once', resources: [{ type: 'ddia', title: 'DDIA Ch 11', url: 'https://dataintensive.net/', source: 'DDIA' }, { type: 'bytebytego', title: 'Message Delivery', url: 'https://blog.bytebytego.com/', source: 'ByteByteGo' }] },
                    { id: 'mq-backpressure', name: 'Backpressure handling', resources: [{ type: 'ddia', title: 'DDIA Ch 11', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'mq-dlq', name: 'Dead letter queues', resources: [{ type: 'article', title: 'Dead Letter Queue', url: 'https://www.geeksforgeeks.org/dead-letter-queue-in-system-design/', source: 'GeeksForGeeks' }] }
                ]
            },
            {
                id: '2.2.5',
                name: 'API Design',
                tasks: [
                    { id: 'api-rest', name: 'REST principles and conventions', resources: [{ type: 'bytebytego', title: 'REST API Design', url: 'https://blog.bytebytego.com/', source: 'ByteByteGo' }] },
                    { id: 'api-pagination', name: 'Pagination, filtering, sorting', resources: [{ type: 'article', title: 'API Pagination', url: 'https://www.moesif.com/blog/technical/api-design/REST-API-Design-Filtering-Sorting-and-Pagination/', source: 'Moesif' }] },
                    { id: 'api-rate-limit', name: 'Rate limiting at API level', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 4', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'api-versioning', name: 'Versioning strategies', resources: [{ type: 'bytebytego', title: 'API Versioning', url: 'https://blog.bytebytego.com/', source: 'ByteByteGo' }] },
                    { id: 'api-graphql', name: 'GraphQL basics (conceptual)', resources: [{ type: 'article', title: 'GraphQL Intro', url: 'https://graphql.org/learn/', source: 'GraphQL' }] }
                ]
            }
        ]
    },
    {
        id: '2.3',
        name: 'System Design Problems',
        groups: [
            {
                id: '2.3.1',
                name: 'Alex Xu Vol 1 Case Studies',
                tasks: [
                    { id: 'sd-url-shortener', name: 'Design URL Shortener (TinyURL)', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 8', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }, { type: 'youtube', title: 'URL Shortener', url: 'https://www.youtube.com/watch?v=JQDHz72OA3c', source: 'NeetCode' }] },
                    { id: 'sd-rate-limiter', name: 'Design Rate Limiter', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 4', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-consistent-hash', name: 'Design Consistent Hashing', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 5', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-kv-store', name: 'Design Key-Value Store', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 6', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-unique-id', name: 'Design Unique ID Generator', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 7', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-web-crawler', name: 'Design Web Crawler', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 9', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-notification', name: 'Design Notification System', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 10', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-news-feed', name: 'Design News Feed / Timeline', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 11', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-chat', name: 'Design Chat System', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 12', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-autocomplete', name: 'Design Search Autocomplete', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 13', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-youtube', name: 'Design YouTube', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 14', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'sd-google-drive', name: 'Design Google Drive', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 15', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] }
                ]
            },
            {
                id: '2.3.2',
                name: 'Alex Xu Vol 2 Case Studies',
                tasks: [
                    { id: 'sd-proximity', name: 'Design Proximity Service (Yelp)', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 1', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] },
                    { id: 'sd-nearby-friends', name: 'Design Nearby Friends', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 2', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] },
                    { id: 'sd-google-maps', name: 'Design Google Maps', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 3', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] },
                    { id: 'sd-distributed-mq', name: 'Design Distributed Message Queue', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 4', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] },
                    { id: 'sd-metrics', name: 'Design Metrics Monitoring', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 5', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] },
                    { id: 'sd-ad-click', name: 'Design Ad Click Event Aggregation', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 6', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] },
                    { id: 'sd-hotel-reservation', name: 'Design Hotel Reservation System', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 7', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] },
                    { id: 'sd-email', name: 'Design Distributed Email Service', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 8', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] },
                    { id: 'sd-s3', name: 'Design S3-like Object Storage', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 9', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] },
                    { id: 'sd-realtime-gaming', name: 'Design Real-time Gaming Leaderboard', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 10', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] },
                    { id: 'sd-payment', name: 'Design Payment System', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 11', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] },
                    { id: 'sd-digital-wallet', name: 'Design Digital Wallet', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 12', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] },
                    { id: 'sd-stock-exchange', name: 'Design Stock Exchange', resources: [{ type: 'book', title: 'Alex Xu Vol 2 - Ch 13', url: 'https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119', source: 'System Design Interview Vol 2' }] }
                ]
            },
            {
                id: '2.3.3',
                name: 'DDIA Key Concepts',
                tasks: [
                    { id: 'ddia-reliable', name: 'DDIA: Reliable, Scalable, Maintainable Apps (Ch 1)', resources: [{ type: 'ddia', title: 'DDIA Chapter 1', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'ddia-data-models', name: 'DDIA: Data Models and Query Languages (Ch 2)', resources: [{ type: 'ddia', title: 'DDIA Chapter 2', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'ddia-storage', name: 'DDIA: Storage and Retrieval (Ch 3)', resources: [{ type: 'ddia', title: 'DDIA Chapter 3', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'ddia-encoding', name: 'DDIA: Encoding and Evolution (Ch 4)', resources: [{ type: 'ddia', title: 'DDIA Chapter 4', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'ddia-replication', name: 'DDIA: Replication (Ch 5)', resources: [{ type: 'ddia', title: 'DDIA Chapter 5', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'ddia-partitioning', name: 'DDIA: Partitioning (Ch 6)', resources: [{ type: 'ddia', title: 'DDIA Chapter 6', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'ddia-transactions', name: 'DDIA: Transactions (Ch 7)', resources: [{ type: 'ddia', title: 'DDIA Chapter 7', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'ddia-distributed', name: 'DDIA: Distributed Systems Problems (Ch 8)', resources: [{ type: 'ddia', title: 'DDIA Chapter 8', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'ddia-consistency', name: 'DDIA: Consistency and Consensus (Ch 9)', resources: [{ type: 'ddia', title: 'DDIA Chapter 9', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'ddia-batch', name: 'DDIA: Batch Processing (Ch 10)', resources: [{ type: 'ddia', title: 'DDIA Chapter 10', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'ddia-stream', name: 'DDIA: Stream Processing (Ch 11)', resources: [{ type: 'ddia', title: 'DDIA Chapter 11', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'ddia-future', name: 'DDIA: Future of Data Systems (Ch 12)', resources: [{ type: 'ddia', title: 'DDIA Chapter 12', url: 'https://dataintensive.net/', source: 'DDIA' }] }
                ]
            }
        ]
    }
];

export const sde2LldSections: Section[] = [
    {
        id: '3.1',
        name: 'OO Design Principles',
        groups: [
            {
                id: '3.1.1',
                name: 'SOLID Principles (Deep Dive)',
                tasks: [
                    { id: 'solid-srp', name: 'Single Responsibility Principle (SRP)', resources: [{ type: 'guide', title: 'SRP', url: 'https://refactoring.guru/design-patterns/solid-principles', source: 'Refactoring Guru' }] },
                    { id: 'solid-ocp', name: 'Open-Closed Principle (OCP)', resources: [{ type: 'guide', title: 'OCP', url: 'https://refactoring.guru/design-patterns/solid-principles', source: 'Refactoring Guru' }] },
                    { id: 'solid-lsp', name: 'Liskov Substitution Principle (LSP)', resources: [{ type: 'guide', title: 'LSP', url: 'https://refactoring.guru/design-patterns/solid-principles', source: 'Refactoring Guru' }] },
                    { id: 'solid-isp', name: 'Interface Segregation Principle (ISP)', resources: [{ type: 'guide', title: 'ISP', url: 'https://refactoring.guru/design-patterns/solid-principles', source: 'Refactoring Guru' }] },
                    { id: 'solid-dip', name: 'Dependency Inversion Principle (DIP)', resources: [{ type: 'guide', title: 'DIP', url: 'https://refactoring.guru/design-patterns/solid-principles', source: 'Refactoring Guru' }] }
                ]
            },
            {
                id: '3.1.2a',
                name: 'Creational Patterns',
                tasks: [
                    { id: 'dp-singleton-thread', name: 'Singleton (thread-safe implementations)', resources: [{ type: 'guide', title: 'Singleton', url: 'https://refactoring.guru/design-patterns/singleton', source: 'Refactoring Guru' }] },
                    { id: 'dp-factory-method', name: 'Factory Method', resources: [{ type: 'guide', title: 'Factory Method', url: 'https://refactoring.guru/design-patterns/factory-method', source: 'Refactoring Guru' }] },
                    { id: 'dp-abstract-factory', name: 'Abstract Factory', resources: [{ type: 'guide', title: 'Abstract Factory', url: 'https://refactoring.guru/design-patterns/abstract-factory', source: 'Refactoring Guru' }] },
                    { id: 'dp-builder-lld', name: 'Builder Pattern', resources: [{ type: 'guide', title: 'Builder', url: 'https://refactoring.guru/design-patterns/builder', source: 'Refactoring Guru' }] },
                    { id: 'dp-prototype', name: 'Prototype Pattern', resources: [{ type: 'guide', title: 'Prototype', url: 'https://refactoring.guru/design-patterns/prototype', source: 'Refactoring Guru' }] }
                ]
            },
            {
                id: '3.1.2b',
                name: 'Structural Patterns',
                tasks: [
                    { id: 'dp-adapter', name: 'Adapter Pattern', resources: [{ type: 'guide', title: 'Adapter', url: 'https://refactoring.guru/design-patterns/adapter', source: 'Refactoring Guru' }] },
                    { id: 'dp-decorator', name: 'Decorator Pattern', resources: [{ type: 'guide', title: 'Decorator', url: 'https://refactoring.guru/design-patterns/decorator', source: 'Refactoring Guru' }] },
                    { id: 'dp-facade', name: 'Facade Pattern', resources: [{ type: 'guide', title: 'Facade', url: 'https://refactoring.guru/design-patterns/facade', source: 'Refactoring Guru' }] },
                    { id: 'dp-proxy', name: 'Proxy Pattern', resources: [{ type: 'guide', title: 'Proxy', url: 'https://refactoring.guru/design-patterns/proxy', source: 'Refactoring Guru' }] }
                ]
            },
            {
                id: '3.1.2c',
                name: 'Behavioral Patterns',
                tasks: [
                    { id: 'dp-strategy-lld', name: 'Strategy Pattern', resources: [{ type: 'guide', title: 'Strategy', url: 'https://refactoring.guru/design-patterns/strategy', source: 'Refactoring Guru' }] },
                    { id: 'dp-observer-lld', name: 'Observer Pattern', resources: [{ type: 'guide', title: 'Observer', url: 'https://refactoring.guru/design-patterns/observer', source: 'Refactoring Guru' }] },
                    { id: 'dp-command', name: 'Command Pattern', resources: [{ type: 'guide', title: 'Command', url: 'https://refactoring.guru/design-patterns/command', source: 'Refactoring Guru' }] },
                    { id: 'dp-state', name: 'State Pattern', resources: [{ type: 'guide', title: 'State', url: 'https://refactoring.guru/design-patterns/state', source: 'Refactoring Guru' }] },
                    { id: 'dp-chain', name: 'Chain of Responsibility', resources: [{ type: 'guide', title: 'Chain of Responsibility', url: 'https://refactoring.guru/design-patterns/chain-of-responsibility', source: 'Refactoring Guru' }] }
                ]
            }
        ]
    },
    {
        id: '3.2',
        name: 'LLD Problem Patterns',
        groups: [
            {
                id: '3.2.1',
                name: 'Cache Design',
                tasks: [
                    { id: 'lld-lru-impl', name: 'HashMap + Doubly Linked List implementation', resources: [{ type: 'youtube', title: 'LRU Cache LLD', url: 'https://www.youtube.com/watch?v=7ABFKPK2hD4', source: 'NeetCode' }] },
                    { id: 'lld-lru-o1', name: 'O(1) get and put operations', resources: [{ type: 'leetcode', title: 'LRU Cache', url: 'https://leetcode.com/problems/lru-cache/', source: 'LeetCode' }] },
                    { id: 'lld-lru-thread', name: 'Thread-safe LRU cache', resources: [{ type: 'youtube', title: 'Thread-safe Cache', url: 'https://www.youtube.com/watch?v=xjYr1OCwp9g', source: 'Concept && Coding' }] },
                    { id: 'lld-eviction', name: 'Eviction policies (LRU, LFU)', resources: [{ type: 'article', title: 'Cache Eviction', url: 'https://www.geeksforgeeks.org/cache-eviction-policies-system-design/', source: 'GeeksForGeeks' }] }
                ]
            },
            {
                id: '3.2.2',
                name: 'Rate Limiter Design',
                tasks: [
                    { id: 'rl-fixed-window', name: 'Fixed Window Counter', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 4', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'rl-sliding-log', name: 'Sliding Window Log', resources: [{ type: 'youtube', title: 'Rate Limiter Algorithms', url: 'https://www.youtube.com/watch?v=FU4WlwfS3G0', source: 'ByteByteGo' }] },
                    { id: 'rl-sliding-counter', name: 'Sliding Window Counter', resources: [{ type: 'article', title: 'Sliding Window Counter', url: 'https://www.geeksforgeeks.org/rate-limiting-algorithms-system-design/', source: 'GeeksForGeeks' }] },
                    { id: 'rl-token-bucket', name: 'Token Bucket', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 4', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] },
                    { id: 'rl-leaky-bucket', name: 'Leaky Bucket', resources: [{ type: 'article', title: 'Leaky Bucket', url: 'https://www.geeksforgeeks.org/leaky-bucket-algorithm/', source: 'GeeksForGeeks' }] },
                    { id: 'rl-user-id', name: 'User identification (API key, IP)', resources: [{ type: 'article', title: 'Rate Limiting Design', url: 'https://www.geeksforgeeks.org/rate-limiting-system-design/', source: 'GeeksForGeeks' }] },
                    { id: 'rl-configurable', name: 'Configurable limits per user', resources: [{ type: 'youtube', title: 'Rate Limiter LLD', url: 'https://www.youtube.com/watch?v=_nCsPn7_OgI', source: 'Concept && Coding' }] },
                    { id: 'rl-thread-safe', name: 'Thread-safe counter updates', resources: [{ type: 'article', title: 'Atomic Counters', url: 'https://www.geeksforgeeks.org/atomic-variables-in-java/', source: 'GeeksForGeeks' }] },
                    { id: 'rl-distributed', name: 'Distributed rate limiting concepts', resources: [{ type: 'book', title: 'Alex Xu Vol 1 - Ch 4', url: 'https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF', source: 'System Design Interview' }] }
                ]
            },
            {
                id: '3.2.3',
                name: 'Message Queue / Pub-Sub Design',
                tasks: [
                    { id: 'mq-topic-sub', name: 'Topic and subscriber management', resources: [{ type: 'youtube', title: 'Pub-Sub LLD', url: 'https://www.youtube.com/watch?v=V-tT9nAVzAo', source: 'Concept && Coding' }] },
                    { id: 'mq-producer-consumer', name: 'Producer and consumer interfaces', resources: [{ type: 'article', title: 'Producer Consumer', url: 'https://www.geeksforgeeks.org/producer-consumer-solution-using-threads-java/', source: 'GeeksForGeeks' }] },
                    { id: 'mq-thread-delivery', name: 'Thread-safe message delivery', resources: [{ type: 'article', title: 'Thread-safe Queue', url: 'https://www.geeksforgeeks.org/blockingqueue-interface-java/', source: 'GeeksForGeeks' }] },
                    { id: 'mq-partition-order', name: 'Message ordering within partitions', resources: [{ type: 'ddia', title: 'DDIA Ch 11', url: 'https://dataintensive.net/', source: 'DDIA' }] }
                ]
            }
        ]
    },
    {
        id: '3.3',
        name: 'Common LLD Problems',
        groups: [
            {
                id: '3.3.1',
                name: 'LLD Practice Problems',
                tasks: [
                    { id: 'lld-parking', name: 'Design Parking Lot System', difficulty: 'Medium', resources: [{ type: 'youtube', title: 'Parking Lot LLD', url: 'https://www.youtube.com/watch?v=tVRyb4HaHgw', source: 'Concept && Coding' }] },
                    { id: 'lld-elevator', name: 'Design Elevator System', difficulty: 'Hard', resources: [{ type: 'youtube', title: 'Elevator LLD', url: 'https://www.youtube.com/watch?v=siqiJAJWUVg', source: 'Concept && Coding' }] },
                    { id: 'lld-library', name: 'Design Library Management System', difficulty: 'Medium', resources: [{ type: 'youtube', title: 'Library LLD', url: 'https://www.youtube.com/watch?v=iOSxEqN-oAk', source: 'Concept && Coding' }] },
                    { id: 'lld-movie-ticket', name: 'Design Movie Ticket Booking System', difficulty: 'Hard', resources: [{ type: 'youtube', title: 'BookMyShow LLD', url: 'https://www.youtube.com/watch?v=lBAwJgoO3Ek', source: 'Concept && Coding' }] },
                    { id: 'lld-filesystem', name: 'Design File System', difficulty: 'Medium', resources: [{ type: 'youtube', title: 'File System LLD', url: 'https://www.youtube.com/watch?v=9Hd2mR8u2YE', source: 'Concept && Coding' }] },
                    { id: 'lld-snake-ladder', name: 'Design Snake & Ladder Game', difficulty: 'Medium', resources: [{ type: 'youtube', title: 'Snake Ladder LLD', url: 'https://www.youtube.com/watch?v=OutDY_ICb80', source: 'Concept && Coding' }] },
                    { id: 'lld-tictactoe', name: 'Design Tic-Tac-Toe', difficulty: 'Easy', resources: [{ type: 'youtube', title: 'Tic-Tac-Toe LLD', url: 'https://www.youtube.com/watch?v=gktZsX9Z8Kc', source: 'Concept && Coding' }] },
                    { id: 'lld-chess', name: 'Design Chess Game (basic)', difficulty: 'Hard', resources: [{ type: 'youtube', title: 'Chess LLD', url: 'https://www.youtube.com/watch?v=RVHNcng0oF0', source: 'Concept && Coding' }] },
                    { id: 'lld-logger', name: 'Design Logging Framework', difficulty: 'Medium', resources: [{ type: 'youtube', title: 'Logger LLD', url: 'https://www.youtube.com/watch?v=FKA2KgkkcqY', source: 'Concept && Coding' }] },
                    { id: 'lld-conn-pool', name: 'Design Connection Pool', difficulty: 'Hard', resources: [{ type: 'article', title: 'Connection Pool', url: 'https://www.geeksforgeeks.org/connection-pooling/', source: 'GeeksForGeeks' }] }
                ]
            }
        ]
    }
];

export const sde2ConcurrencySections: Section[] = [
    {
        id: '4.1',
        name: 'Concurrency Fundamentals',
        groups: [
            {
                id: '4.1.1',
                name: 'Core Concepts',
                tasks: [
                    { id: 'conc-process-thread', name: 'Process vs Thread', resources: [{ type: 'youtube', title: 'Process vs Thread', url: 'https://www.youtube.com/watch?v=4rLW7zg21gI', source: 'Jacob Sorber' }] },
                    { id: 'conc-vs-parallel', name: 'Concurrency vs Parallelism', resources: [{ type: 'youtube', title: 'Concurrency vs Parallelism', url: 'https://www.youtube.com/watch?v=Y1pgpn2gOSg', source: 'Jakob Jenkov' }] },
                    { id: 'conc-lifecycle', name: 'Thread lifecycle and states', resources: [{ type: 'article', title: 'Thread Lifecycle', url: 'https://www.geeksforgeeks.org/lifecycle-and-states-of-a-thread-in-java/', source: 'GeeksForGeeks' }] },
                    { id: 'conc-context-switch', name: 'Context switching', resources: [{ type: 'article', title: 'Context Switching', url: 'https://www.geeksforgeeks.org/context-switch-in-operating-system/', source: 'GeeksForGeeks' }] },
                    { id: 'conc-race', name: 'Race conditions and critical sections', resources: [{ type: 'youtube', title: 'Race Conditions', url: 'https://www.youtube.com/watch?v=FY9livorrJI', source: 'Jacob Sorber' }] }
                ]
            },
            {
                id: '4.1.2',
                name: 'Synchronization Primitives',
                tasks: [
                    { id: 'sync-mutex', name: 'Mutex and locks', resources: [{ type: 'youtube', title: 'Mutex', url: 'https://www.youtube.com/watch?v=DvF3AsTglUU', source: 'Jacob Sorber' }] },
                    { id: 'sync-semaphore', name: 'Semaphores (binary and counting)', resources: [{ type: 'article', title: 'Semaphores', url: 'https://www.geeksforgeeks.org/semaphores-in-process-synchronization/', source: 'GeeksForGeeks' }] },
                    { id: 'sync-synchronized', name: 'Synchronized keyword/blocks', resources: [{ type: 'article', title: 'Synchronized', url: 'https://www.geeksforgeeks.org/synchronized-in-java/', source: 'GeeksForGeeks' }] },
                    { id: 'sync-reentrant', name: 'ReentrantLock vs synchronized', resources: [{ type: 'article', title: 'ReentrantLock', url: 'https://www.geeksforgeeks.org/reentrant-lock-java/', source: 'GeeksForGeeks' }] },
                    { id: 'sync-condition', name: 'Condition variables (wait, notify, notifyAll)', resources: [{ type: 'article', title: 'Wait Notify', url: 'https://www.geeksforgeeks.org/inter-thread-communication-java/', source: 'GeeksForGeeks' }] }
                ]
            },
            {
                id: '4.1.3',
                name: 'Thread Safety',
                tasks: [
                    { id: 'ts-volatile', name: 'Volatile keyword and visibility', resources: [{ type: 'article', title: 'Volatile', url: 'https://www.geeksforgeeks.org/volatile-keyword-in-java/', source: 'GeeksForGeeks' }] },
                    { id: 'ts-atomic', name: 'Atomic operations and classes', resources: [{ type: 'article', title: 'Atomic Classes', url: 'https://www.geeksforgeeks.org/atomic-variables-in-java/', source: 'GeeksForGeeks' }] },
                    { id: 'ts-concurrent', name: 'Thread-safe collections (ConcurrentHashMap)', resources: [{ type: 'article', title: 'ConcurrentHashMap', url: 'https://www.geeksforgeeks.org/concurrenthashmap-in-java/', source: 'GeeksForGeeks' }] },
                    { id: 'ts-immutable', name: 'Immutability for thread safety', resources: [{ type: 'article', title: 'Immutability', url: 'https://www.geeksforgeeks.org/create-immutable-class-java/', source: 'GeeksForGeeks' }] }
                ]
            }
        ]
    },
    {
        id: '4.2',
        name: 'Concurrency Patterns',
        groups: [
            {
                id: '4.2.1',
                name: 'Producer-Consumer Problem',
                tasks: [
                    { id: 'pc-bounded', name: 'Bounded buffer problem', resources: [{ type: 'article', title: 'Bounded Buffer', url: 'https://www.geeksforgeeks.org/producer-consumer-problem-using-semaphores-set-1/', source: 'GeeksForGeeks' }] },
                    { id: 'pc-semaphore', name: 'Solution with semaphores', resources: [{ type: 'article', title: 'P-C Semaphore', url: 'https://www.geeksforgeeks.org/producer-consumer-problem-using-semaphores-set-1/', source: 'GeeksForGeeks' }] },
                    { id: 'pc-condition', name: 'Solution with condition variables', resources: [{ type: 'article', title: 'P-C Condition Vars', url: 'https://www.geeksforgeeks.org/producer-consumer-solution-using-threads-java/', source: 'GeeksForGeeks' }] },
                    { id: 'pc-blocking-queue', name: 'BlockingQueue abstraction', resources: [{ type: 'article', title: 'BlockingQueue', url: 'https://www.geeksforgeeks.org/blockingqueue-interface-java/', source: 'GeeksForGeeks' }] }
                ]
            },
            {
                id: '4.2.2',
                name: 'Thread Pools',
                tasks: [
                    { id: 'tp-why', name: 'Why use thread pools (resource management)', resources: [{ type: 'article', title: 'Thread Pools', url: 'https://www.geeksforgeeks.org/thread-pools-java/', source: 'GeeksForGeeks' }] },
                    { id: 'tp-executor', name: 'ExecutorService framework', resources: [{ type: 'article', title: 'ExecutorService', url: 'https://www.geeksforgeeks.org/java-util-concurrent-executorservice-interface-with-examples/', source: 'GeeksForGeeks' }] },
                    { id: 'tp-types', name: 'Types: Fixed, Cached, Scheduled', resources: [{ type: 'article', title: 'Executor Types', url: 'https://www.geeksforgeeks.org/thread-pools-java/', source: 'GeeksForGeeks' }] },
                    { id: 'tp-runnable-callable', name: 'Runnable vs Callable', resources: [{ type: 'article', title: 'Runnable vs Callable', url: 'https://www.geeksforgeeks.org/difference-between-callable-and-runnable-in-java/', source: 'GeeksForGeeks' }] },
                    { id: 'tp-future', name: 'Future and CompletableFuture', resources: [{ type: 'article', title: 'CompletableFuture', url: 'https://www.geeksforgeeks.org/completablefuture-in-java/', source: 'GeeksForGeeks' }] }
                ]
            },
            {
                id: '4.2.3',
                name: 'Readers-Writers Problem',
                tasks: [
                    { id: 'rw-concept', name: 'Multiple readers, single writer', resources: [{ type: 'article', title: 'Readers-Writers', url: 'https://www.geeksforgeeks.org/readers-writers-problem-set-1-introduction-and-readers-preference-solution/', source: 'GeeksForGeeks' }] },
                    { id: 'rw-lock', name: 'ReadWriteLock implementation', resources: [{ type: 'article', title: 'ReadWriteLock', url: 'https://www.geeksforgeeks.org/java-util-concurrent-locks-readwritelock-interface/', source: 'GeeksForGeeks' }] },
                    { id: 'rw-starvation', name: 'Starvation considerations', resources: [{ type: 'article', title: 'Starvation', url: 'https://www.geeksforgeeks.org/starvation-and-aging-in-operating-systems/', source: 'GeeksForGeeks' }] }
                ]
            }
        ]
    },
    {
        id: '4.3',
        name: 'Deadlock',
        groups: [
            {
                id: '4.3.1',
                name: 'Deadlock Fundamentals',
                tasks: [
                    { id: 'dl-four', name: 'Four necessary conditions (Coffman)', resources: [{ type: 'youtube', title: 'Deadlock Conditions', url: 'https://www.youtube.com/watch?v=oEbXlbmqoXk', source: 'Neso Academy' }] },
                    { id: 'dl-mutual', name: 'Mutual Exclusion', resources: [{ type: 'article', title: 'Deadlock Conditions', url: 'https://www.geeksforgeeks.org/conditions-for-deadlock-in-operating-system/', source: 'GeeksForGeeks' }] },
                    { id: 'dl-hold-wait', name: 'Hold and Wait', resources: [{ type: 'article', title: 'Hold and Wait', url: 'https://www.geeksforgeeks.org/conditions-for-deadlock-in-operating-system/', source: 'GeeksForGeeks' }] },
                    { id: 'dl-no-preempt', name: 'No Preemption', resources: [{ type: 'article', title: 'No Preemption', url: 'https://www.geeksforgeeks.org/conditions-for-deadlock-in-operating-system/', source: 'GeeksForGeeks' }] },
                    { id: 'dl-circular', name: 'Circular Wait', resources: [{ type: 'article', title: 'Circular Wait', url: 'https://www.geeksforgeeks.org/conditions-for-deadlock-in-operating-system/', source: 'GeeksForGeeks' }] }
                ]
            },
            {
                id: '4.3.2',
                name: 'Deadlock Prevention & Handling',
                tasks: [
                    { id: 'dl-lock-order', name: 'Lock ordering strategy', resources: [{ type: 'article', title: 'Deadlock Prevention', url: 'https://www.geeksforgeeks.org/deadlock-prevention/', source: 'GeeksForGeeks' }] },
                    { id: 'dl-timeout', name: 'Lock timeout (tryLock)', resources: [{ type: 'article', title: 'TryLock', url: 'https://www.geeksforgeeks.org/lock-trylock-method-in-java-with-examples/', source: 'GeeksForGeeks' }] },
                    { id: 'dl-avoid-nested', name: 'Avoiding nested locks', resources: [{ type: 'article', title: 'Avoid Deadlocks', url: 'https://www.geeksforgeeks.org/deadlock-in-java-multithreading/', source: 'GeeksForGeeks' }] },
                    { id: 'dl-jstack', name: 'Deadlock detection tools (jstack)', resources: [{ type: 'article', title: 'JStack', url: 'https://www.geeksforgeeks.org/how-to-detect-deadlock-in-java/', source: 'GeeksForGeeks' }] },
                    { id: 'dl-livelock', name: 'Livelock vs Starvation', resources: [{ type: 'article', title: 'Livelock', url: 'https://www.geeksforgeeks.org/deadlock-starvation-and-livelock/', source: 'GeeksForGeeks' }] }
                ]
            }
        ]
    }
];

export const sde2CsFundSections: Section[] = [
    {
        id: '5.1',
        name: 'Operating Systems',
        groups: [
            {
                id: '5.1.1',
                name: 'OS Concepts',
                tasks: [
                    { id: 'os-scheduling', name: 'Process scheduling algorithms', resources: [{ type: 'article', title: 'CPU Scheduling', url: 'https://www.geeksforgeeks.org/cpu-scheduling-in-operating-systems/', source: 'GeeksForGeeks' }] },
                    { id: 'os-memory', name: 'Memory management (paging, virtual memory)', resources: [{ type: 'article', title: 'Memory Management', url: 'https://www.geeksforgeeks.org/memory-management-in-operating-system/', source: 'GeeksForGeeks' }] },
                    { id: 'os-fs', name: 'File system concepts', resources: [{ type: 'article', title: 'File Systems', url: 'https://www.geeksforgeeks.org/file-systems-in-operating-system/', source: 'GeeksForGeeks' }] },
                    { id: 'os-ipc', name: 'IPC mechanisms (pipes, shared memory, sockets)', resources: [{ type: 'article', title: 'IPC', url: 'https://www.geeksforgeeks.org/inter-process-communication-ipc/', source: 'GeeksForGeeks' }] }
                ]
            }
        ]
    },
    {
        id: '5.2',
        name: 'Database Concepts',
        groups: [
            {
                id: '5.2.1',
                name: 'Advanced DB Topics',
                tasks: [
                    { id: 'db-acid-deep', name: 'ACID properties deep dive', resources: [{ type: 'ddia', title: 'DDIA Ch 7', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-isolation', name: 'Transaction isolation levels', resources: [{ type: 'ddia', title: 'DDIA Ch 7', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-index-btree', name: 'Indexing (B-tree, hash indexes)', resources: [{ type: 'ddia', title: 'DDIA Ch 3', url: 'https://dataintensive.net/', source: 'DDIA' }] },
                    { id: 'db-query-opt', name: 'Query optimization basics', resources: [{ type: 'article', title: 'Query Optimization', url: 'https://www.geeksforgeeks.org/query-optimization-in-relational-algebra/', source: 'GeeksForGeeks' }] },
                    { id: 'db-locking-mvcc', name: 'Locking and MVCC', resources: [{ type: 'ddia', title: 'DDIA Ch 7', url: 'https://dataintensive.net/', source: 'DDIA' }] }
                ]
            }
        ]
    },
    {
        id: '5.3',
        name: 'Networking',
        groups: [
            {
                id: '5.3.1',
                name: 'Network Concepts',
                tasks: [
                    { id: 'net-tcp-udp', name: 'TCP vs UDP', resources: [{ type: 'article', title: 'TCP vs UDP', url: 'https://www.geeksforgeeks.org/differences-between-tcp-and-udp/', source: 'GeeksForGeeks' }] },
                    { id: 'net-http', name: 'HTTP/HTTPS basics', resources: [{ type: 'article', title: 'HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview', source: 'MDN' }] },
                    { id: 'net-dns', name: 'DNS resolution', resources: [{ type: 'article', title: 'DNS', url: 'https://www.geeksforgeeks.org/domain-name-system-dns-in-application-layer/', source: 'GeeksForGeeks' }] },
                    { id: 'net-websocket', name: 'WebSocket for real-time communication', resources: [{ type: 'article', title: 'WebSocket', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API', source: 'MDN' }] }
                ]
            }
        ]
    }
];

export const sde2BehavioralSections: Section[] = [
    {
        id: '6.1',
        name: 'STAR Method (Advanced)',
        groups: [
            {
                id: '6.1.1',
                name: 'SDE-2 Level Stories',
                tasks: [
                    { id: 'star-impact', name: 'Crafting stories for mid-level impact', resources: [{ type: 'youtube', title: 'STAR Method', url: 'https://www.youtube.com/watch?v=0nN7Q7DrI6Q', source: 'Indeed' }] },
                    { id: 'star-ownership', name: 'Demonstrating ownership and initiative', resources: [{ type: 'article', title: 'Ownership Stories', url: 'https://www.themuse.com/advice/star-interview-method', source: 'The Muse' }] },
                    { id: 'star-cross-team', name: 'Cross-team collaboration examples', resources: [{ type: 'youtube', title: 'Collaboration Stories', url: 'https://www.youtube.com/watch?v=CpcxVE5JIX4', source: 'Dan Croitor' }] },
                    { id: 'star-mentorship', name: 'Mentorship and code review impact', resources: [{ type: 'article', title: 'Mentorship Stories', url: 'https://www.themuse.com/advice/star-interview-method', source: 'The Muse' }] }
                ]
            }
        ]
    },
    {
        id: '6.2',
        name: 'SDE-2 Level Expectations',
        groups: [
            {
                id: '6.2.1',
                name: 'Mid-Level Competencies',
                tasks: [
                    { id: 'sde2-ownership', name: 'Independent project ownership', resources: [{ type: 'youtube', title: 'Project Ownership', url: 'https://www.youtube.com/watch?v=tjqs6rPqfCQ', source: 'Dan Croitor' }] },
                    { id: 'sde2-decisions', name: 'Technical decision making', resources: [{ type: 'article', title: 'Technical Decisions', url: 'https://www.levels.fyi/blog/', source: 'Levels.fyi' }] },
                    { id: 'sde2-influence', name: 'Influencing without authority', resources: [{ type: 'youtube', title: 'Influence Stories', url: 'https://www.youtube.com/watch?v=fqZXydTBpzg', source: 'Dan Croitor' }] },
                    { id: 'sde2-ambiguity', name: 'Handling ambiguity', resources: [{ type: 'article', title: 'Ambiguity', url: 'https://www.themuse.com/advice/', source: 'The Muse' }] },
                    { id: 'sde2-drive', name: 'Driving projects to completion', resources: [{ type: 'youtube', title: 'Deliver Results', url: 'https://www.youtube.com/watch?v=G6KDLglx0Tc', source: 'Dan Croitor' }] }
                ]
            }
        ]
    },
    {
        id: '6.3',
        name: 'Company-Specific Principles',
        groups: [
            {
                id: '6.3.1',
                name: 'Amazon Leadership Principles',
                tasks: [
                    { id: 'amz-customer', name: 'Customer Obsession', resources: [{ type: 'youtube', title: 'Customer Obsession', url: 'https://www.youtube.com/watch?v=CpcxVE5JIX4', source: 'Dan Croitor' }] },
                    { id: 'amz-ownership', name: 'Ownership', resources: [{ type: 'youtube', title: 'Ownership', url: 'https://www.youtube.com/watch?v=tjqs6rPqfCQ', source: 'Dan Croitor' }] },
                    { id: 'amz-invent', name: 'Invent and Simplify', resources: [{ type: 'youtube', title: 'Invent Simplify', url: 'https://www.youtube.com/watch?v=XJ2BHlqJFCM', source: 'Dan Croitor' }] },
                    { id: 'amz-right', name: 'Are Right, A Lot', resources: [{ type: 'youtube', title: 'Are Right', url: 'https://www.youtube.com/watch?v=fqZXydTBpzg', source: 'Dan Croitor' }] },
                    { id: 'amz-learn', name: 'Learn and Be Curious', resources: [{ type: 'article', title: 'LPs Guide', url: 'https://www.amazon.jobs/en/principles', source: 'Amazon Jobs' }] },
                    { id: 'amz-hire', name: 'Hire and Develop the Best', resources: [{ type: 'youtube', title: 'Hire Best', url: 'https://www.youtube.com/watch?v=CpcxVE5JIX4', source: 'Dan Croitor' }] },
                    { id: 'amz-standards', name: 'Insist on Highest Standards', resources: [{ type: 'article', title: 'LPs Guide', url: 'https://www.amazon.jobs/en/principles', source: 'Amazon Jobs' }] },
                    { id: 'amz-think-big', name: 'Think Big', resources: [{ type: 'youtube', title: 'Think Big', url: 'https://www.youtube.com/watch?v=XJ2BHlqJFCM', source: 'Dan Croitor' }] },
                    { id: 'amz-bias', name: 'Bias for Action', resources: [{ type: 'youtube', title: 'Bias for Action', url: 'https://www.youtube.com/watch?v=G6KDLglx0Tc', source: 'Dan Croitor' }] },
                    { id: 'amz-frugality', name: 'Frugality', resources: [{ type: 'article', title: 'LPs Guide', url: 'https://www.amazon.jobs/en/principles', source: 'Amazon Jobs' }] },
                    { id: 'amz-trust', name: 'Earn Trust', resources: [{ type: 'youtube', title: 'Earn Trust', url: 'https://www.youtube.com/watch?v=tjqs6rPqfCQ', source: 'Dan Croitor' }] },
                    { id: 'amz-dive-deep', name: 'Dive Deep', resources: [{ type: 'youtube', title: 'Dive Deep', url: 'https://www.youtube.com/watch?v=fqZXydTBpzg', source: 'Dan Croitor' }] },
                    { id: 'amz-backbone', name: 'Have Backbone; Disagree and Commit', resources: [{ type: 'youtube', title: 'Backbone', url: 'https://www.youtube.com/watch?v=CpcxVE5JIX4', source: 'Dan Croitor' }] },
                    { id: 'amz-deliver', name: 'Deliver Results', resources: [{ type: 'youtube', title: 'Deliver Results', url: 'https://www.youtube.com/watch?v=G6KDLglx0Tc', source: 'Dan Croitor' }] },
                    { id: 'amz-employer', name: 'Strive to be Earths Best Employer', resources: [{ type: 'article', title: 'LPs Guide', url: 'https://www.amazon.jobs/en/principles', source: 'Amazon Jobs' }] },
                    { id: 'amz-success', name: 'Success and Scale Bring Broad Responsibility', resources: [{ type: 'article', title: 'LPs Guide', url: 'https://www.amazon.jobs/en/principles', source: 'Amazon Jobs' }] }
                ]
            },
            {
                id: '6.3.2',
                name: 'Other Company Principles',
                tasks: [
                    { id: 'google-googley', name: 'Google: Googleyness and problem-solving', resources: [{ type: 'article', title: 'Googleyness', url: 'https://www.levels.fyi/blog/what-is-googleyness.html', source: 'Levels.fyi' }] },
                    { id: 'meta-move', name: 'Meta: Move Fast, Focus on Impact, Be Bold', resources: [{ type: 'article', title: 'Meta Values', url: 'https://www.metacareers.com/', source: 'Meta Careers' }] },
                    { id: 'msft-growth', name: 'Microsoft: Growth Mindset', resources: [{ type: 'article', title: 'Growth Mindset', url: 'https://careers.microsoft.com/', source: 'Microsoft Careers' }] }
                ]
            }
        ]
    }
];

