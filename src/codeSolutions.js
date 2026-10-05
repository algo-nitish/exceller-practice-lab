const cpp = (body) => `#include <bits/stdc++.h>\nusing namespace std;\n\n${body.trim()}`;

export const cppSolutions = {
  "two-sum": cpp(`vector<int> twoSum(vector<int>& nums, int target) {
  unordered_map<long long, int> seen;
  for (int i = 0; i < (int)nums.size(); ++i) {
    long long need = (long long)target - nums[i];
    auto it = seen.find(need);
    if (it != seen.end()) return {it->second, i};
    seen[nums[i]] = i;
  }
  return {};
}`),
  brackets: cpp(`bool isValid(string s) {
  vector<char> st;
  for (char ch : s) {
    if (ch == '(' || ch == '[' || ch == '{') st.push_back(ch);
    else {
      if (st.empty()) return false;
      char open = st.back(); st.pop_back();
      if ((ch == ')' && open != '(') || (ch == ']' && open != '[') || (ch == '}' && open != '{')) return false;
    }
  }
  return st.empty();
}`),
  "shortest-path": cpp(`int shortestPath(vector<vector<int>>& graph, int start, int destination) {
  vector<int> distance(graph.size(), -1);
  queue<int> q;
  distance[start] = 0; q.push(start);
  while (!q.empty()) {
    int v = q.front(); q.pop();
    if (v == destination) return distance[v];
    for (int next : graph[v]) if (distance[next] == -1) {
      distance[next] = distance[v] + 1;
      q.push(next);
    }
  }
  return -1;
}`),
  stairs: cpp(`long long minCostClimbingStairs(vector<int>& cost) {
  long long oneBack = 0, twoBack = 0;
  for (int i = 2; i <= (int)cost.size(); ++i) {
    long long current = min(oneBack + cost[i - 1], twoBack + cost[i - 2]);
    twoBack = oneBack; oneBack = current;
  }
  return oneBack;
}`),
  "first-unique": cpp(`string firstUnique(string s) {
  int count[26] = {};
  for (char ch : s) ++count[ch - 'a'];
  for (char ch : s) if (count[ch - 'a'] == 1) return string(1, ch);
  return "";
}`),
  "course-order": cpp(`vector<int> findOrder(int n, vector<vector<int>>& prerequisites) {
  vector<vector<int>> graph(n);
  vector<int> indegree(n, 0), order;
  for (const auto& p : prerequisites) { graph[p[1]].push_back(p[0]); ++indegree[p[0]]; }
  queue<int> ready;
  for (int v = 0; v < n; ++v) if (indegree[v] == 0) ready.push(v);
  while (!ready.empty()) {
    int course = ready.front(); ready.pop(); order.push_back(course);
    for (int next : graph[course]) if (--indegree[next] == 0) ready.push(next);
  }
  return (int)order.size() == n ? order : vector<int>{};
}`),
  "word-ladder": cpp(`int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
  if (beginWord == endWord) return 1;
  unordered_set<string> remaining(wordList.begin(), wordList.end());
  if (!remaining.count(endWord)) return 0;
  queue<pair<string, int>> q;
  q.push({beginWord, 1});
  while (!q.empty()) {
    auto [word, steps] = q.front(); q.pop();
    if (word == endWord) return steps;
    for (int i = 0; i < (int)word.size(); ++i) {
      char old = word[i];
      for (char ch = 'a'; ch <= 'z'; ++ch) if (ch != old) {
        word[i] = ch;
        auto it = remaining.find(word);
        if (it != remaining.end()) { q.push({word, steps + 1}); remaining.erase(it); }
      }
      word[i] = old;
    }
  }
  return 0;
}`),
  "network-delay": cpp(`long long networkDelayTime(vector<vector<int>>& edges, int n, int k) {
  vector<vector<pair<int, int>>> graph(n + 1);
  for (const auto& e : edges) graph[e[0]].push_back({e[1], e[2]});
  const long long INF = LLONG_MAX / 4;
  vector<long long> dist(n + 1, INF);
  priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> pq;
  dist[k] = 0; pq.push({0, k});
  while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d != dist[u]) continue;
    for (auto [v, weight] : graph[u]) if (d + weight < dist[v]) {
      dist[v] = d + weight;
      pq.push({dist[v], v});
    }
  }
  long long answer = 0;
  for (int v = 1; v <= n; ++v) { if (dist[v] == INF) return -1; answer = max(answer, dist[v]); }
  return answer;
}`),
  "edit-distance": cpp(`int minDistance(string a, string b) {
  int m = a.size(), n = b.size();
  vector<vector<int>> dp(m + 1, vector<int>(n + 1));
  iota(dp[0].begin(), dp[0].end(), 0);
  for (int i = 0; i <= m; ++i) dp[i][0] = i;
  for (int i = 1; i <= m; ++i) for (int j = 1; j <= n; ++j) {
    if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1];
    else dp[i][j] = 1 + min({dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]});
  }
  return dp[m][n];
}`),
  "min-coins": cpp(`int coinChange(vector<int>& coins, int amount) {
  const int INF = amount + 1;
  vector<int> dp(amount + 1, INF); dp[0] = 0;
  for (int value = 1; value <= amount; ++value) for (int coin : coins)
    if (coin <= value && dp[value - coin] != INF) dp[value] = min(dp[value], dp[value - coin] + 1);
  return dp[amount] == INF ? -1 : dp[amount];
}`),
  "range-sum-mutable": cpp(`class NumArray {
  int n;
  vector<long long> bit, values;
  void add(int index, long long delta) { for (int i = index + 1; i <= n; i += i & -i) bit[i] += delta; }
  long long prefix(int index) const { long long sum = 0; for (int i = index + 1; i > 0; i -= i & -i) sum += bit[i]; return sum; }
public:
  NumArray(vector<int>& nums) : n(nums.size()), bit(n + 1, 0), values(nums.begin(), nums.end()) {
    for (int i = 0; i < n; ++i) add(i, values[i]);
  }
  void update(int index, int value) { long long delta = (long long)value - values[index]; values[index] = value; add(index, delta); }
  long long sumRange(int left, int right) const { return prefix(right) - (left == 0 ? 0 : prefix(left - 1)); }
};`),
  "lru-cache": cpp(`class LRUCache {
  int capacity;
  list<pair<int, int>> order;
  unordered_map<int, list<pair<int, int>>::iterator> where;
public:
  explicit LRUCache(int c) : capacity(c) {}
  int get(int key) {
    auto it = where.find(key); if (it == where.end()) return -1;
    order.splice(order.begin(), order, it->second);
    return it->second->second;
  }
  void put(int key, int value) {
    auto it = where.find(key);
    if (it != where.end()) { it->second->second = value; order.splice(order.begin(), order, it->second); return; }
    order.push_front({key, value}); where[key] = order.begin();
    if ((int)where.size() > capacity) { where.erase(order.back().first); order.pop_back(); }
  }
};`),
  "maximal-rectangle": cpp(`int maximalRectangle(vector<vector<char>>& matrix) {
  if (matrix.empty() || matrix[0].empty()) return 0;
  int rows = matrix.size(), cols = matrix[0].size(), best = 0;
  vector<int> height(cols, 0);
  for (int r = 0; r < rows; ++r) {
    for (int c = 0; c < cols; ++c) height[c] = matrix[r][c] == '1' ? height[c] + 1 : 0;
    stack<int> st;
    for (int c = 0; c <= cols; ++c) {
      while (!st.empty() && (c == cols || height[st.top()] > height[c])) {
        int h = height[st.top()]; st.pop();
        int left = st.empty() ? -1 : st.top();
        best = max(best, h * (c - left - 1));
      }
      st.push(c);
    }
  }
  return best;
}`),
  "median-stream": cpp(`class MedianFinder {
  priority_queue<int> lower;
  priority_queue<int, vector<int>, greater<int>> upper;
public:
  void addNum(int value) {
    if (lower.empty() || value <= lower.top()) lower.push(value); else upper.push(value);
    if (lower.size() > upper.size() + 1) { upper.push(lower.top()); lower.pop(); }
    else if (upper.size() > lower.size()) { lower.push(upper.top()); upper.pop(); }
  }
  double findMedian() const {
    if (lower.size() > upper.size()) return lower.top();
    return ((long long)lower.top() + upper.top()) / 2.0;
  }
};`),
  "word-search": cpp(`bool exist(vector<vector<char>>& board, string word) {
  if (word.empty()) return true;
  int rows = board.size(), cols = board[0].size();
  function<bool(int,int,int)> dfs = [&](int r, int c, int i) {
    if (i == (int)word.size()) return true;
    if (r < 0 || c < 0 || r >= rows || c >= cols || board[r][c] != word[i]) return false;
    char saved = board[r][c]; board[r][c] = '#';
    bool found = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1);
    board[r][c] = saved;
    return found;
  };
  for (int r = 0; r < rows; ++r) for (int c = 0; c < cols; ++c) if (dfs(r, c, 0)) return true;
  return false;
}`),
  "largest-subarray-k": cpp(`int longestSubarrayAtMostK(vector<int>& nums, long long k) {
  int n = nums.size();
  vector<long long> prefix(n + 1, 0);
  for (int i = 0; i < n; ++i) prefix[i + 1] = prefix[i] + nums[i];
  vector<long long> coords = prefix;
  sort(coords.begin(), coords.end());
  coords.erase(unique(coords.begin(), coords.end()), coords.end());
  int base = 1; while (base < (int)coords.size()) base <<= 1;
  const int INF = INT_MAX;
  vector<int> tree(2 * base, INF);
  auto update = [&](int index, int value) {
    int p = base + index; tree[p] = min(tree[p], value);
    for (p >>= 1; p > 0; p >>= 1) tree[p] = min(tree[p * 2], tree[p * 2 + 1]);
  };
  auto query = [&](int left, int right) {
    int answer = INF; left += base; right += base;
    while (left < right) {
      if (left & 1) answer = min(answer, tree[left++]);
      if (right & 1) answer = min(answer, tree[--right]);
      left >>= 1; right >>= 1;
    }
    return answer;
  };
  int best = 0;
  for (int right = 0; right <= n; ++right) {
    int first = lower_bound(coords.begin(), coords.end(), prefix[right] - k) - coords.begin();
    int earliest = query(first, coords.size());
    if (earliest != INF) best = max(best, right - earliest);
    int at = lower_bound(coords.begin(), coords.end(), prefix[right]) - coords.begin();
    update(at, right);
  }
  return best;
}`),
  "minimum-window": cpp(`string minWindow(string s, string t) {
  if (t.empty()) return "";
  array<int, 256> need{};
  for (unsigned char ch : t) ++need[ch];
  int missing = t.size(), left = 0, bestStart = 0, bestLength = INT_MAX;
  for (int right = 0; right < (int)s.size(); ++right) {
    unsigned char ch = s[right];
    if (need[ch] > 0) --missing;
    --need[ch];
    while (missing == 0) {
      int length = right - left + 1;
      if (length < bestLength) { bestLength = length; bestStart = left; }
      unsigned char drop = s[left++];
      ++need[drop];
      if (need[drop] > 0) ++missing;
    }
  }
  return bestLength == INT_MAX ? "" : s.substr(bestStart, bestLength);
}`),
  "islands-dsu": cpp(`class DSU {
  vector<int> parent, size;
public:
  explicit DSU(int n) : parent(n), size(n, 1) { iota(parent.begin(), parent.end(), 0); }
  int find(int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); }
  bool unite(int a, int b) {
    a = find(a); b = find(b); if (a == b) return false;
    if (size[a] < size[b]) swap(a, b);
    parent[b] = a; size[a] += size[b]; return true;
  }
};

int numIslands(vector<vector<char>>& grid) {
  if (grid.empty() || grid[0].empty()) return 0;
  int rows = grid.size(), cols = grid[0].size(), count = 0;
  DSU dsu(rows * cols);
  for (int r = 0; r < rows; ++r) for (int c = 0; c < cols; ++c) {
    if (grid[r][c] != '1') continue;
    ++count; int id = r * cols + c;
    if (r > 0 && grid[r - 1][c] == '1' && dsu.unite(id, id - cols)) --count;
    if (c > 0 && grid[r][c - 1] == '1' && dsu.unite(id, id - 1)) --count;
  }
  return count;
}`),
  "min-path-grid": cpp(`long long minPathSum(vector<vector<int>>& grid) {
  int rows = grid.size(), cols = grid[0].size();
  vector<long long> dp(cols, 0);
  dp[0] = grid[0][0];
  for (int c = 1; c < cols; ++c) dp[c] = dp[c - 1] + grid[0][c];
  for (int r = 1; r < rows; ++r) {
    dp[0] += grid[r][0];
    for (int c = 1; c < cols; ++c) dp[c] = min(dp[c], dp[c - 1]) + grid[r][c];
  }
  return dp.back();
}`),
  "kth-largest": cpp(`int findKthLargest(vector<int>& nums, int k) {
  int target = nums.size() - k;
  nth_element(nums.begin(), nums.begin() + target, nums.end());
  return nums[target];
}`),
  "validate-bst": cpp(`struct TreeNode {
  int val; TreeNode* left; TreeNode* right;
  explicit TreeNode(int value) : val(value), left(nullptr), right(nullptr) {}
};

bool isValidBST(TreeNode* root) {
  if (!root) return true;
  struct State { TreeNode* node; long long low, high; };
  stack<State> pending;
  pending.push({root, LLONG_MIN, LLONG_MAX});
  while (!pending.empty()) {
    auto [node, low, high] = pending.top(); pending.pop();
    if (node->val <= low || node->val >= high) return false;
    if (node->left) pending.push({node->left, low, node->val});
    if (node->right) pending.push({node->right, node->val, high});
  }
  return true;
}`),
  "lca-binary-tree": cpp(`struct TreeNode {
  int val; TreeNode* left; TreeNode* right;
  explicit TreeNode(int value) : val(value), left(nullptr), right(nullptr) {}
};

TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
  if (!root) return nullptr;
  unordered_map<TreeNode*, TreeNode*> parent;
  stack<TreeNode*> pending;
  parent[root] = nullptr; pending.push(root);
  while ((!parent.count(p) || !parent.count(q)) && !pending.empty()) {
    TreeNode* node = pending.top(); pending.pop();
    if (node->left) { parent[node->left] = node; pending.push(node->left); }
    if (node->right) { parent[node->right] = node; pending.push(node->right); }
  }
  if (!parent.count(p) || !parent.count(q)) return nullptr;
  unordered_set<TreeNode*> ancestors;
  for (TreeNode* node = p; node; node = parent[node]) ancestors.insert(node);
  for (TreeNode* node = q; node; node = parent[node]) if (ancestors.count(node)) return node;
  return nullptr;
}`),
};

const javaSignatures = {
  "two-sum": "public int[] twoSum(int[] nums, int target)",
  brackets: "public boolean isValid(String s)",
  "shortest-path": "public int shortestPath(List<List<Integer>> graph, int start, int destination)",
  stairs: "public long minCostClimbingStairs(int[] cost)",
  "first-unique": "public String firstUnique(String s)",
  "course-order": "public int[] findOrder(int n, int[][] prerequisites)",
  "word-ladder": "public int ladderLength(String beginWord, String endWord, List<String> wordList)",
  "network-delay": "public long networkDelayTime(int[][] edges, int n, int k)",
  "edit-distance": "public int minDistance(String a, String b)",
  "min-coins": "public int coinChange(int[] coins, int amount)",
  "maximal-rectangle": "public int maximalRectangle(char[][] matrix)",
  "minimum-window": "public String minWindow(String s, String t)",
  "min-path-grid": "public long minPathSum(int[][] grid)",
  "kth-largest": "public int findKthLargest(int[] nums, int k)",
};

export function javaReference(task) {
  const body = task.solution;
  if (task.id === "validate-bst") return `import java.util.*;\n\nclass Solution {
  static class TreeNode { int val; TreeNode left, right; TreeNode(int val) { this.val = val; } }
  static class State { TreeNode node; long low, high; State(TreeNode n, long lo, long hi) { node = n; low = lo; high = hi; } }
  public boolean isValidBST(TreeNode root) {\n${body.split("\n").map((line) => "    " + line).join("\n")}\n  }
}`;
  if (task.id === "lca-binary-tree") return `import java.util.*;\n\nclass Solution {
  static class TreeNode { int val; TreeNode left, right; TreeNode(int val) { this.val = val; } }
  public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {\n${body.split("\n").map((line) => "    " + line).join("\n")}\n  }
}`;
  if (task.id === "range-sum-mutable") return `import java.util.*;\n\nclass NumArray {
  private final int n;
  private final long[] bit;
  private final long[] values;
  NumArray(int[] nums) {
    n = nums.length; bit = new long[n + 1]; values = new long[n];
    for (int i = 0; i < n; i++) { values[i] = nums[i]; add(i, values[i]); }
  }
  private void add(int index, long delta) { for (int i = index + 1; i <= n; i += i & -i) bit[i] += delta; }
  private long prefix(int index) { long sum = 0; for (int i = index + 1; i > 0; i -= i & -i) sum += bit[i]; return sum; }
  public void update(int index, int value) { long delta = (long)value - values[index]; values[index] = value; add(index, delta); }
  public long sumRange(int left, int right) { return prefix(right) - (left == 0 ? 0 : prefix(left - 1)); }
}`;
  if (task.id === "lru-cache") return `import java.util.*;\n\n${body}`;
  if (task.id === "median-stream") return `import java.util.*;\n\nclass MedianFinder {\n${body.split("\n").map((line) => "  " + line).join("\n")}\n}`;
  if (task.id === "word-search" || task.id === "largest-subarray-k") return `import java.util.*;\n\nclass Solution {\n${body.split("\n").map((line) => "  " + line).join("\n")}\n}`;
  if (task.id === "islands-dsu") return `import java.util.*;\n\nclass Solution {
  static class DSU {
    int[] parent, size;
    DSU(int n) { parent = new int[n]; size = new int[n]; for (int i=0;i<n;i++){parent[i]=i;size[i]=1;} }
    int find(int x) { if (parent[x] != x) parent[x] = find(parent[x]); return parent[x]; }
    boolean union(int a, int b) { a=find(a); b=find(b); if(a==b)return false; if(size[a]<size[b]){int t=a;a=b;b=t;} parent[b]=a; size[a]+=size[b]; return true; }
  }
  public int numIslands(char[][] grid) {\n${body.split("\n").map((line) => "    " + line).join("\n")}\n  }\n}`;
  const signature = javaSignatures[task.id];
  if (!signature) return `import java.util.*;\n\n${body}`;
  return `import java.util.*;\n\nclass Solution {\n  ${signature} {\n${body.split("\n").map((line) => "    " + line).join("\n")}\n  }\n}`;
}

export function referenceCode(task, language) {
  if (language === "cpp") return cppSolutions[task.id] || "// C++ reference is not available for this scenario yet.";
  return javaReference(task);
}
