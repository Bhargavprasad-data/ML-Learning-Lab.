export const EXPERIMENTS = [
  {
    id: 1,
    title: 'House Price Prediction',
    short: 'Predict a house price from property features using regression.',
    alg: 'Linear Regression',
    dataset: 'Boston Housing CSV (course reference)',
    url: 'https://www.kaggle.com/puxama/bostoncsv',
    icon: '🏠',
    goal: 'Understand how a regression model fits a relationship between input features and a continuous target such as house price.',
    formula: 'ŷ = b₀ + b₁x',
    details: 'Linear regression estimates coefficients that minimize the sum of squared residuals. With multiple features, the model becomes ŷ = b₀ + b₁x₁ + … + bₚxₚ. The interactive graph below uses a one-feature teaching example so that slope and intercept can be seen directly.',
    steps: [
      'Choose or inspect the input feature x and target price y.',
      'Fit a line that minimizes the squared vertical residuals.',
      'Use the fitted coefficients to predict a price for a new x value.',
      'Evaluate predictions with MAE, MSE, RMSE and R² on held-out data.'
    ],
    links: [
      ['Scikit-learn: Linear Regression', 'https://scikit-learn.org/stable/modules/linear_model.html#ordinary-least-squares'],
      ['StatQuest: Linear Regression', 'https://www.youtube.com/results?search_query=StatQuest+linear+regression'],
      ['Kaggle: Boston Housing CSV', 'https://www.kaggle.com/puxama/bostoncsv']
    ],
    quiz: [
      ['What does the slope b₁ represent?', ['Change in predicted y for one-unit increase in x', 'The number of rows', 'The prediction error'], 0],
      ['Which metric is expressed in the target units?', ['MSE', 'RMSE', 'R²'], 1]
    ]
  },
  {
    id: 2,
    title: 'Height / Weight Prediction',
    short: 'Explore regression between a person’s height and weight.',
    alg: 'Simple Linear Regression',
    dataset: 'SOCR Heights and Weights',
    url: 'http://wiki.stat.ucla.edu/socr/index.php/SOCR_Data_Dinov_020108_HeightsWeights',
    icon: '📏',
    goal: 'Use a continuous feature to predict a continuous response and interpret the regression line.',
    formula: 'Weight̂ = b₀ + b₁ × Height',
    details: 'A simple regression model represents the average linear trend between height and weight. Real measurements vary around the line, so a prediction is an estimate, not an exact personal measurement.',
    steps: [
      'Inspect the height and weight columns.',
      'Plot height against weight to inspect the trend.',
      'Estimate the slope and intercept from training observations.',
      'Predict a weight for a selected height and evaluate residuals.'
    ],
    links: [
      ['SOCR Heights and Weights dataset', 'http://wiki.stat.ucla.edu/socr/index.php/SOCR_Data_Dinov_020108_HeightsWeights'],
      ['Scikit-learn: Linear Regression', 'https://scikit-learn.org/stable/modules/linear_model.html#ordinary-least-squares'],
      ['Khan Academy: Regression', 'https://www.khanacademy.org/math/statistics-probability/describing-relationships-quantitative-data']
    ],
    quiz: [
      ['What does a residual measure?', ['Observed minus predicted value', 'Number of features', 'The slope'], 0],
      ['Why should we inspect a scatter plot?', ['To see trend, spread and possible outliers', 'To remove the target', 'To guarantee accuracy'], 0]
    ]
  },
  {
    id: 3,
    title: 'Handwritten Digit Recognition',
    short: 'Recognize handwritten digits using K-Nearest Neighbours and Decision Tree classifiers.',
    alg: 'KNN Classifier · Decision Tree Classifier · MNIST',
    dataset: 'MNIST handwritten digits',
    url: 'http://yann.lecun.com/exdb/mnist/',
    icon: '✍️',
    goal: 'Represent handwritten digits as pixel-feature vectors and compare instance-based KNN classification with rule-based Decision Tree classification.',
    formula: 'KNN: ŷ = mode{yᵢ : xᵢ ∈ Nₖ(x)}   ·   Image: 28 × 28 = 784 features',
    details: 'Each MNIST image is a 28 × 28 grayscale matrix. Flattening it creates 784 pixel features. KNN classifies a new image using the majority label among its K closest training images; a Decision Tree follows learned feature tests from root to leaf. The drawing playground uses small illustrative digit templates in the browser, not the full MNIST training set.',
    steps: [
      'Represent each image as a 28 × 28 grayscale matrix and normalize pixel values to [0,1].',
      'Flatten each image into a 784-dimensional feature vector.',
      'KNN: calculate distances to labelled training images and vote among the K nearest neighbours.',
      'Decision Tree: follow feature-based tests from the root node to a predicted digit leaf.',
      'Compare predictions and evaluate on unseen MNIST test images using accuracy and a 10-class confusion matrix.'
    ],
    links: [
      ['MNIST database', 'http://yann.lecun.com/exdb/mnist/'],
      ['Scikit-learn: K-Nearest Neighbors', 'https://scikit-learn.org/stable/modules/neighbors.html'],
      ['Scikit-learn: Decision Trees', 'https://scikit-learn.org/stable/modules/tree.html'],
      ['TensorFlow: MNIST classification tutorial', 'https://www.tensorflow.org/tutorials/quickstart/beginner']
    ],
    quiz: [
      ['How many pixel features are in a 28 × 28 image?', ['28', '784', '1024'], 1],
      ['How does KNN choose a class?', ['Majority vote of nearest labelled examples', 'Follow a root-to-leaf path', 'Choose the largest pixel'], 0],
      ['What does a Decision Tree use to reach a prediction?', ['Feature tests at decision nodes', 'Only Euclidean distance', 'Random class selection'], 0]
    ]
  },
  {
    id: 4,
    title: 'Customer Segmentation',
    short: 'Group customers by similarities in age, income and spending behaviour.',
    alg: 'K-Means Clustering',
    dataset: 'Mall Customers',
    url: 'https://www.kaggle.com/shwetabh123/mall-customers',
    icon: '👥',
    goal: 'Understand unsupervised grouping, centroids, distance and the effect of the number of clusters K.',
    formula: 'μⱼ = (1 / |Cⱼ|) Σₓ∈Cⱼ x',
    details: 'K-Means alternates between assigning each point to its nearest centroid and recomputing each centroid as the mean of its assigned points. Feature scaling matters because distance-based clustering is sensitive to units.',
    steps: [
      'Choose K initial centroids.',
      'Assign each customer to the nearest centroid.',
      'Recalculate each centroid as the mean of its cluster.',
      'Repeat until assignments or centroids stop changing.',
      'Interpret clusters using original customer features.'
    ],
    links: [
      ['Scikit-learn: K-Means', 'https://scikit-learn.org/stable/modules/clustering.html#k-means'],
      ['Kaggle: Mall Customers', 'https://www.kaggle.com/shwetabh123/mall-customers'],
      ['StatQuest: K-Means', 'https://www.youtube.com/results?search_query=StatQuest+K+means']
    ],
    quiz: [
      ['Does K-Means require class labels?', ['Yes', 'No', 'Only for K=2'], 1],
      ['What does a centroid represent?', ['Mean position of points in a cluster', 'The farthest point', 'The class label'], 0]
    ]
  },
  {
    id: 5,
    title: 'Parkinson’s Prediction',
    short: 'Study binary classification and boosted decision trees using a voice-feature dataset.',
    alg: 'XGBoost Classifier',
    dataset: 'UCI Parkinson’s dataset',
    url: 'https://archive.ics.uci.edu/ml/datasets/parkinsons',
    icon: '🧬',
    goal: 'Understand how gradient-boosted trees combine weak learners to improve classification.',
    formula: 'Fₜ(x) = Fₜ₋₁(x) + η · fₜ(x)',
    details: 'Gradient boosting adds trees sequentially. Each new tree is fitted to improve the current ensemble by following the loss gradient. XGBoost adds regularization and efficient tree-building methods. The playground is a simplified teaching ensemble, not a clinical predictor.',
    steps: [
      'Prepare labelled examples and select voice-related features.',
      'Split data into training and test sets, preserving class balance.',
      'Train an initial prediction model.',
      'Add trees to reduce the objective’s loss, using a learning rate.',
      'Evaluate with precision, recall, F1-score and confusion matrix.'
    ],
    links: [
      ['UCI Parkinson’s dataset', 'https://archive.ics.uci.edu/ml/datasets/parkinsons'],
      ['XGBoost documentation', 'https://xgboost.readthedocs.io/en/stable/'],
      ['Scikit-learn: Ensemble methods', 'https://scikit-learn.org/stable/modules/ensemble.html#gradient-boosting']
    ],
    quiz: [
      ['What does learning rate η control?', ['Contribution of each new tree', 'Number of classes', 'Dataset row count'], 0],
      ['Why report recall for a screening classifier?', ['It measures how many actual positives are found', 'It measures file size', 'It is always equal to accuracy'], 0]
    ]
  },
  {
    id: 6,
    title: 'Wine Quality Prediction & Regression Model Comparison',
    short: 'Predict the numeric wine-quality score and compare regression algorithms.',
    alg: 'Linear Regression · Decision Tree Regressor · Random Forest Regressor · Gradient Boosting Regressor',
    dataset: 'UCI Wine Quality',
    url: 'https://archive.ics.uci.edu/ml/datasets/wine+quality',
    icon: '🍇',
    goal: 'Predict the numeric quality score from physicochemical wine attributes and compare regression models using the same train/test split.',
    formula: 'MAE = (1/n)Σ|yᵢ − ŷᵢ|   ·   RMSE = √[(1/n)Σ(yᵢ − ŷᵢ)²]   ·   R² = 1 − SSres/SStot',
    details: 'This experiment is a regression task: the target is the numeric wine-quality score. Compare Linear Regression, Decision Tree Regressor, Random Forest Regressor and Gradient Boosting Regressor. Use identical features, preprocessing and train/test partitions so that the comparison is fair. KNN is not included in this wine experiment; KNN is covered in Experiment 3 for handwritten digit classification.',
    steps: [
      'Load the UCI red or white wine-quality data and inspect physicochemical input features.',
      'Set quality as the continuous numeric target variable.',
      'Split the dataset into training and testing sets using the same random state for every model.',
      'Train Linear Regression, Decision Tree Regressor, Random Forest Regressor and Gradient Boosting Regressor.',
      'Compare MAE, MSE, RMSE and R² on the held-out test set.',
      'Interpret underfitting, overfitting, feature importance and differences between the models.'
    ],
    links: [
      ['UCI Wine Quality dataset', 'https://archive.ics.uci.edu/ml/datasets/wine+quality'],
      ['Scikit-learn: Linear Models', 'https://scikit-learn.org/stable/modules/linear_model.html'],
      ['Scikit-learn: Decision Tree Regression', 'https://scikit-learn.org/stable/modules/tree.html#regression'],
      ['Scikit-learn: Random Forests and Gradient Boosting', 'https://scikit-learn.org/stable/modules/ensemble.html'],
      ['Scikit-learn: Regression metrics', 'https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics']
    ],
    quiz: [
      ['What is the target in this wine-quality regression experiment?', ['Numeric wine-quality score', 'Wine colour only', 'Predicted class label'], 0],
      ['Which metric is in the same units as the quality target?', ['RMSE', 'MSE', 'R²'], 0],
      ['Why use the same train/test split for all regressors?', ['To make model comparison fair', 'To increase the target values', 'To avoid evaluating models'], 0]
    ]
  },
  {
    id: 7,
    title: 'Email Spam Detection',
    short: 'Classify messages as spam or non-spam using word-related evidence.',
    alg: 'Naive Bayes',
    dataset: 'UCI Spambase',
    url: 'https://archive.ics.uci.edu/ml/datasets/Spambase',
    icon: '✉️',
    goal: 'Understand probabilistic classification and how feature evidence updates class probabilities.',
    formula: 'P(C|x) ∝ P(C) × Πⱼ P(xⱼ|C)',
    details: 'Naive Bayes applies Bayes’ theorem with a conditional-independence assumption between features. Spambase contains engineered numeric email features, so a raw text demo is illustrative and is not a trained Spambase model.',
    steps: [
      'Represent emails with suitable features.',
      'Estimate class priors from training data.',
      'Estimate feature likelihoods for each class.',
      'Compute posterior scores for spam and non-spam.',
      'Evaluate precision, recall and false-positive behaviour.'
    ],
    links: [
      ['UCI Spambase dataset', 'https://archive.ics.uci.edu/ml/datasets/Spambase'],
      ['Scikit-learn: Naive Bayes', 'https://scikit-learn.org/stable/modules/naive_bayes.html'],
      ['Google ML: Classification metrics', 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall']
    ],
    quiz: [
      ['What is the “naive” assumption?', ['Conditional independence of features given class', 'All classes are equally large', 'No training data is needed'], 0],
      ['What is a false positive in spam filtering?', ['A legitimate email marked as spam', 'Spam marked as spam', 'An email with no subject'], 0]
    ]
  },
  {
    id: 8,
    title: 'Fraud Detection with Clustering',
    short: 'Explore how unusual transactions can be flagged as potential anomalies.',
    alg: 'K-Means · Anomaly Analysis',
    dataset: 'Enron email corpus (course reference)',
    url: 'https://www.cs.cmu.edu/~enron/',
    icon: '🛡️',
    goal: 'Use clustering and distance from a cluster centre to explore unusual observations.',
    formula: 'Anomaly score(x) = minⱼ d(x, μⱼ)',
    details: 'K-Means is not a fraud detector by itself. A practical anomaly workflow may inspect distance to the nearest centroid, cluster size, domain rules and labelled validation data. An anomaly is a lead for review, not proof of fraud.',
    steps: [
      'Create numerical features for each transaction or record.',
      'Scale features before distance-based analysis.',
      'Fit clusters to typical patterns.',
      'Calculate distance to the nearest centroid.',
      'Review high-distance records as potential anomalies.'
    ],
    links: [
      ['CMU Enron corpus', 'https://www.cs.cmu.edu/~enron/'],
      ['Scikit-learn: Clustering', 'https://scikit-learn.org/stable/modules/clustering.html'],
      ['Scikit-learn: Outlier detection', 'https://scikit-learn.org/stable/modules/outlier_detection.html']
    ],
    quiz: [
      ['Does an anomaly automatically mean fraud?', ['Yes', 'No', 'Only when K=3'], 1],
      ['Why scale features before K-Means?', ['To prevent large-unit features dominating distance', 'To remove all outliers', 'To make labels'], 0]
    ]
  },
  {
    id: 9,
    title: 'Fake Restaurant Review Detection',
    short: 'Explore a linear SVM decision boundary for review classification.',
    alg: 'Support Vector Machine · TF-IDF',
    dataset: 'Yelp Open Dataset',
    url: 'https://www.yelp.com/dataset',
    icon: '⭐',
    goal: 'Understand support vectors, margins and the role of text feature extraction.',
    formula: 'f(x) = wᵀx + b     Prediction = sign(f(x))',
    details: 'Text is converted to numeric features, often using TF-IDF. A linear SVM finds a separating hyperplane with a large margin. The two-dimensional plot is a simplified feature-space illustration; real review classification uses many text features and requires labelled examples.',
    steps: [
      'Clean and tokenize review text.',
      'Convert text to TF-IDF vectors.',
      'Train an SVM on labelled reviews.',
      'Inspect support vectors and the separating margin.',
      'Evaluate on held-out labelled reviews.'
    ],
    links: [
      ['Yelp Open Dataset', 'https://www.yelp.com/dataset'],
      ['Scikit-learn: SVM', 'https://scikit-learn.org/stable/modules/svm.html'],
      ['Scikit-learn: TF-IDF text features', 'https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction']
    ],
    quiz: [
      ['What are support vectors?', ['Training points closest to the separating boundary', 'All points far from the boundary', 'The class names'], 0],
      ['What does TF-IDF represent?', ['Term importance adjusted by document frequency', 'Tree depth', 'Image brightness'], 0]
    ]
  },
  {
    id: 10,
    title: 'Path Optimization with Q-Learning',
    short: 'Train an agent to find a route through a grid world using rewards.',
    alg: 'Reinforcement Learning · Q-Learning',
    dataset: 'Interactive Grid World',
    url: 'https://www.geeksforgeeks.org/machine-learning/q-learning-in-python/',
    icon: '🧭',
    goal: 'Explore agent, state, action, reward, policy and value updates in a small environment.',
    formula: 'Q(s,a) ← Q(s,a) + α[r + γ maxₐ′Q(s′,a′) − Q(s,a)]',
    details: 'Q-Learning is a model-free temporal-difference method. The agent explores actions, receives rewards and updates action values. A greedy policy later chooses the action with the highest learned Q-value.',
    steps: [
      'Observe the current state.',
      'Choose an action using exploration or the current policy.',
      'Move and receive a reward.',
      'Update Q(s,a) using the Bellman target.',
      'Repeat over episodes and inspect the learned path.'
    ],
    links: [
      ['Q-Learning overview', 'https://www.geeksforgeeks.org/machine-learning/q-learning-in-python/'],
      ['Sutton & Barto: Reinforcement Learning book', 'http://incompleteideas.net/book/the-book-2nd.html'],
      ['Gymnasium documentation', 'https://gymnasium.farama.org/']
    ],
    quiz: [
      ['What does γ represent?', ['Discount factor', 'Learning rate', 'Number of actions'], 0],
      ['Why use ε-greedy exploration?', ['To sometimes try non-greedy actions', 'To remove rewards', 'To stop learning'], 0]
    ]
  },
  {
    id: 11,
    title: 'Product Recommendation System',
    short: 'Recommend products using feature similarity and user preferences.',
    alg: 'Content-Based Filtering · Cosine Similarity',
    dataset: 'UCSD Product Recommendation datasets',
    url: 'https://cseweb.ucsd.edu/~jmcauley/datasets.html',
    icon: '🛍️',
    goal: 'Understand how product feature vectors and similarity scores can generate recommendations.',
    formula: 'cos(θ) = (u · v) / (||u|| ||v||)',
    details: 'A content-based recommender compares an item profile with a user profile or selected item vector. Collaborative filtering instead uses patterns across users and items. This playground uses illustrative product attributes.',
    steps: [
      'Represent products with numeric or encoded attributes.',
      'Build a user preference or selected-product vector.',
      'Calculate cosine similarity.',
      'Rank products by similarity.',
      'Inspect why each item was recommended.'
    ],
    links: [
      ['UCSD recommender datasets', 'https://cseweb.ucsd.edu/~jmcauley/datasets.html'],
      ['Google: Recommendation systems', 'https://developers.google.com/machine-learning/recommendation'],
      ['Scikit-learn: Cosine similarity', 'https://scikit-learn.org/stable/modules/metrics.html#cosine-similarity']
    ],
    quiz: [
      ['What does a larger cosine similarity usually indicate?', ['More similar vector direction', 'Greater physical distance', 'More missing values'], 0],
      ['Collaborative filtering uses patterns from…', ['User-item interactions', 'Only product descriptions', 'Only item colour'], 0]
    ]
  },
  {
    id: 12,
    title: 'Movie Review Sentiment Analysis',
    short: 'Classify text as positive or negative and inspect word evidence.',
    alg: 'NLP · TF-IDF · Naive Bayes',
    dataset: 'Stanford IMDB Movie Reviews',
    url: 'http://ai.stanford.edu/~amaas/data/sentiment/',
    icon: '🎬',
    goal: 'Understand text preprocessing, vectorization and sentiment classification.',
    formula: 'ŷ = argmax꜀ P(C) Πⱼ P(wⱼ|C)',
    details: 'A sentiment pipeline converts text into features such as TF-IDF vectors and learns associations with sentiment labels. The live text box uses a small transparent teaching lexicon, not a trained IMDB classifier.',
    steps: [
      'Normalize and tokenize review text.',
      'Convert tokens into numeric features using TF-IDF.',
      'Train a classifier on labelled positive and negative reviews.',
      'Predict sentiment for new text.',
      'Evaluate with precision, recall, F1-score and a confusion matrix.'
    ],
    links: [
      ['Stanford IMDB dataset', 'http://ai.stanford.edu/~amaas/data/sentiment/'],
      ['Scikit-learn: Text feature extraction', 'https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction'],
      ['NLTK book: Text classification', 'https://www.nltk.org/book/ch06.html']
    ],
    quiz: [
      ['What is tokenization?', ['Splitting text into tokens', 'Scaling numeric columns', 'Removing the target'], 0],
      ['Why use a test set?', ['To estimate performance on unseen data', 'To increase training accuracy', 'To select the file name'], 0]
    ]
  }
];

export const PSEUDOCODE = {
  1: 'Load housing dataset\nSelect feature X and target y\nSplit data into train and test sets\nFit LinearRegression(X_train, y_train)\nPredict y_hat = model.predict(X_test)\nEvaluate MAE, MSE, RMSE and R²',
  2: 'Load height and weight observations\nPlot height against weight\nFit y_hat = b0 + b1 * height\nPredict for a new height\nInspect residuals and evaluation metrics',
  3: 'Load labelled MNIST images\nNormalize pixel values and flatten 28x28 images to 784 features\nKNN: compute distances and vote among K nearest images\nDecision Tree: follow learned feature tests to a leaf\nPredict test labels; compare accuracy and confusion matrix',
  4: 'Initialize K centroids\nRepeat until convergence:\n  Assign each point to nearest centroid\n  Update each centroid to cluster mean\nInspect clusters and within-cluster variation',
  5: 'Initialize ensemble prediction F0\nFor each boosting round t:\n  Compute loss gradients / residual information\n  Fit a tree to improve current predictions\n  Update Ft = Ft-1 + learning_rate * tree\nEvaluate on held-out data',
  6: 'Load wine physicochemical features and numeric quality target\nSplit once into training and test sets\nFit Linear Regression, Decision Tree Regressor, Random Forest Regressor and Gradient Boosting Regressor\nPredict numeric quality scores on the same test set\nCompare MAE, MSE, RMSE and R²',
  7: 'Extract email features\nEstimate class priors P(spam), P(ham)\nEstimate feature likelihoods per class\nCompute posterior class scores\nChoose class with larger posterior score',
  8: 'Create numeric transaction features\nScale features\nFit K-Means to typical patterns\nCompute distance to nearest centroid\nReview high-distance records as anomalies',
  9: 'Clean and tokenize review text\nTransform text with TF-IDF\nFit SVM on labelled examples\nPredict held-out review labels\nInspect margin and classification metrics',
  10: 'Initialize Q(s,a) values\nFor each episode:\n  Observe state s and choose action a\n  Execute action; observe reward r and next state s\n  Update Q(s,a) with Bellman target\nFollow greedy policy after learning',
  11: 'Encode product attributes as vectors\nBuild user or selected-item profile\nCompute cosine similarity to candidates\nRank candidates by similarity\nRecommend top-ranked items',
  12: 'Normalize and tokenize reviews\nConvert tokens to TF-IDF features\nFit classifier on labelled reviews\nPredict positive / negative sentiment\nEvaluate precision, recall and F1-score'
};

export const OBSTACLES = [8, 14, 20, 26];

// Illustrative 2D points for the K-Means playground (was missing from the original HTML)
export const BASE_PTS = [
  [1.5, 2.0], [2.2, 1.4], [2.8, 2.6], [1.9, 3.1], [3.1, 1.8],
  [5.0, 7.2], [5.8, 8.0], [4.5, 8.3], [6.1, 6.9], [5.3, 6.5],
  [8.0, 2.8], [8.6, 3.5], [7.4, 3.8], [8.9, 2.1], [7.6, 2.3]
];
