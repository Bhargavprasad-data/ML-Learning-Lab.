export const TUTOR_PROFILES = {
  1: {
    explain:
      'House price prediction is a regression problem because the target is a continuous number. Linear Regression estimates a relationship between house features and price. In the one-feature illustration, the model is ŷ = b₀ + b₁x. b₀ is the intercept and b₁ is the slope.',
    hint: 'Change one input at a time. Watch how the predicted price changes when the feature increases. Then inspect the residual: observed price minus predicted price.',
    viva: 'What is the difference between a regression problem and a classification problem? Why do we use RMSE or MAE for house-price prediction?',
  },
  2: {
    explain:
      'Height and weight are continuous variables, so this experiment uses regression. A fitted line describes the average trend, but individual observations can lie above or below it. The vertical difference between an observed value and its prediction is the residual.',
    hint: 'Inspect the scatter plot first. Ask whether the points follow an approximately linear trend and whether any observations look unusual.',
    viva: 'What does the slope mean in height-to-weight regression? What does a residual represent?',
  },
  3: {
    explain:
      'A 28 × 28 grayscale digit image contains 784 pixel values. KNN compares a new image with labelled examples, selects the K closest images and predicts by majority vote. A Decision Tree instead applies learned feature tests from a root node to a leaf.',
    hint: 'For KNN, draw a clear digit, change K and compare the prediction. A small K is more sensitive to individual neighbours; a larger K uses a broader neighbourhood. For the Decision Tree, follow the feature-test path to the leaf.',
    viva: 'Why are MNIST images represented by 784 features? How does changing K affect KNN classification? How is a Decision Tree different from KNN?',
  },
  4: {
    explain:
      'K-Means is an unsupervised clustering algorithm. It alternates between assigning each customer to the nearest centroid and updating each centroid to the mean of its assigned points. K is the number of clusters selected by the learner.',
    hint: 'Change K and observe how the groups and centroids change. Compare the within-cluster spread and remember that features with large numeric scales can dominate distance unless scaled.',
    viva: 'Why is K-Means called unsupervised learning? What is a centroid, and what does the elbow method help us choose?',
  },
  5: {
    explain:
      'XGBoost is a gradient-boosted tree method. Trees are added sequentially so that later trees improve the current predictions by learning patterns in the errors or loss gradients. Learning rate and tree complexity affect the fit.',
    hint: 'Change one boosting parameter at a time. A very complex model may fit training data closely but generalize poorly. This educational playground is not a medical diagnostic tool.',
    viva: 'How does boosting differ from bagging? What is the role of the learning rate in XGBoost?',
  },
  6: {
    explain:
      'Wine quality is treated here as a regression task because the quality score is numeric. Compare Linear Regression, Decision Tree Regressor, Random Forest Regressor and Gradient Boosting Regressor on the same train/test split. Use MAE, MSE, RMSE and R²; do not use KNN classification in this experiment.',
    hint: 'Select each regressor and compare the shape of its fitted predictions. Linear Regression fits a straight-line relationship; a tree creates piecewise predictions; Random Forest averages trees; Gradient Boosting adds trees sequentially.',
    viva: 'Why is Wine Quality treated as regression in this lab? What does a lower RMSE indicate? How does Random Forest reduce variance compared with a single tree?',
  },
  7: {
    explain:
      'Spam detection is a classification task. A Naive Bayes model estimates how likely the observed features are under each class and predicts spam or non-spam using the larger posterior score.',
    hint: 'Try messages with different words and inspect which words contribute evidence. The small browser demonstration is a teaching lexicon, not a trained Spambase model.',
    viva: 'What is Bayes’ theorem? Why is the Naive Bayes assumption called conditional independence?',
  },
  8: {
    explain:
      'K-Means can group transactions by similarity. A record far from typical cluster centres may be flagged for investigation as a potential anomaly. An anomaly is not proof of fraud.',
    hint: 'Move the transaction point and change the distance threshold. Notice how the same point can change from within-pattern to flagged when the threshold changes.',
    viva: 'Why can clustering help identify unusual transactions? Why does an anomaly flag not prove fraud?',
  },
  9: {
    explain:
      'A Support Vector Machine learns a separating boundary between classes. The margin is the distance between the decision boundary and the closest training examples, called support vectors. For text reviews, TF-IDF converts text into numeric features before classification.',
    hint: 'Move the query point across the boundary and observe its predicted class. Change the margin illustration and identify the examples closest to the boundary.',
    viva: 'What are support vectors? What is the purpose of the margin in an SVM?',
  },
  10: {
    explain:
      'Q-Learning is a model-free reinforcement learning method. The agent observes a state, chooses an action, receives a reward and updates Q(s,a) using a Bellman target. Over repeated episodes it learns a policy for reaching the goal.',
    hint: 'Train for more episodes and observe the learned route. Alpha controls how strongly new information updates Q-values; gamma controls the importance of future rewards.',
    viva: 'What do state, action and reward represent in the grid world? What is the role of alpha and gamma in Q-Learning?',
  },
  11: {
    explain:
      'A recommendation system ranks items for a user. In content-based recommendation, item features are compared with a user or item profile. Cosine similarity measures the angle between feature vectors; higher similarity indicates a closer direction.',
    hint: 'Change the preference sliders and observe how the ranking changes. Ask which product features are receiving more weight in the current profile.',
    viva: 'How does content-based filtering differ from collaborative filtering? What does cosine similarity measure?',
  },
  12: {
    explain:
      'Sentiment analysis classifies text according to opinion, such as positive or negative. A typical machine learning pipeline preprocesses reviews, converts text into TF-IDF features, trains a classifier and evaluates predictions on held-out data.',
    hint: 'Try a review containing both positive and negative expressions. Discuss why a simple word-list demonstration can miss context, negation and sarcasm.',
    viva: 'What is TF-IDF? Why is text converted into numerical features before training a classifier?',
  },
};
